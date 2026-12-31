import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, existsSync, rmSync, writeFileSync, mkdirSync, cpSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { template, validate } from "./model.mjs";
import { checkVtt } from "./media.mjs";
import { page } from "./render.mjs";

const here = import.meta.dirname;
const example = () => JSON.parse(readFileSync(join(here,"example/course.json"),"utf8"));
function workspace(t) {
  const dir = mkdtempSync(join(tmpdir(),"course-test-"));
  t.after(() => rmSync(dir,{recursive:true,force:true}));
  return dir;
}
function invoke(args, success=true) {
  const r=spawnSync(process.execPath,[join(here,"course.mjs"),...args],{encoding:"utf8",env:{...process.env,MINIMAX_API_KEY:""}});
  assert.equal(r.status,success?0:1,r.stderr);
  return r.stdout+r.stderr;
}

test("新目录与课数独立，模板不会误过审或覆盖原件",t=>{
  const dir=join(workspace(t),"新课");
  invoke(["init",dir,"--count=5"]);
  const source = join(dir,"course.json");
  assert.deepEqual(JSON.parse(readFileSync(source)),template(5));
  assert.match(invoke(["build",dir],false),/完整文字/);
  assert.match(invoke(["init",dir],false),/不会覆盖/);
  assert.equal(JSON.parse(readFileSync(source)).lessons.length,5);
});

test("反馈时间、教学层次、答案、题目和课名问题",()=>{
  const c=example();
  assert.deepEqual(validate(c),[]);
  c.lessons[1].stages[1].minutes++;
  c.lessons[0].check.answer="不存在";
  c.lessons[2].title=c.lessons[1].title;
  const errors=validate(c).join("\n");
  for(const term of ["第 2 课 四段分钟数","第 1 课 选项","标题重复"]) assert.ok(errors.includes(term));
  delete c.lessons[0].levels.core;
  assert.match(validate(c).join(""),/levels.core/);
});

test("三课草稿生成教案、练习和清单，九段配音预览不收费，缺媒体时不得当作成品",t=>{
  const dir=workspace(t);
  const c=example();
  writeFileSync(join(dir,"course.json"),JSON.stringify(c));
  assert.match(invoke(["build",dir]),/缺少 21 项/);
  assert.match(invoke(["check",dir,"--full"],false),/01\/opening.webp/);
  assert.match(invoke(["voice",dir,"--lesson=all","--part=all","--dry-run"]),/共 9 段/);
  assert.match(invoke(["voice",dir,"--lesson=4"],false),/超出/);
  assert.match(invoke(["voice",dir,"--synthesize","--dry-run"],false),/不能同时/);
  const read=f=>readFileSync(join(dir,"preview",f),"utf8");
  const list=JSON.parse(read("production.json"));
  assert.equal(list.lessons.length,3);
  for(const l of c.lessons) {
    assert.ok(read("teacher.md").includes(l.solution));
    for (const panel of l.panels) assert.ok(read("teacher.md").includes(panel.line));
    assert.ok(!read("index.html").includes(l.solution));
    assert.ok(read("index.html").includes(l.transfer));
  }
  assert.equal(list.lessons[1].files.length,7);
  assert.equal(list.lessons[1].files[4].text,c.lessons[1].stages.map(s=>s.script).join("<#0.6#>"));
  assert.ok(!existsSync(join(dir,"media")));
});

test("外来课程文字按文本呈现，缺少字幕时不显示视频",()=>{
  const c=example();
  c.title="</title><script>alert(1)</script>";
  const html=page(c,new Set(["01/lesson.mp4","01/intro.mp3"]));
  assert.ok(!html.includes(c.title));
  assert.ok(html.includes("&lt;script&gt;"));
  assert.ok(!html.includes("<video"));
  assert.ok(html.includes("../media/01/intro.mp3"));
});

test("逐句字幕检查重叠、越界和错字",()=>{
  const v="WEBVTT\n\n00:00:00.000 --> 00:00:01.000\n甲。\n\n00:00:01.000 --> 00:00:02.000\n乙。";
  assert.doesNotThrow(()=>checkVtt(v,["甲。","乙。"],2));
  assert.doesNotThrow(()=>checkVtt(v.replace("01.000\n","01.000 line:85%\n"),["甲。","乙。"],2));
  assert.throws(()=>checkVtt(v,["甲。","丁。"],2),/不符/);
  assert.throws(()=>checkVtt(v,["甲。","乙。"],1.9),/超出/);
  assert.throws(()=>checkVtt(v.replace("01.000 -->","00.900 -->"),["甲。","乙。"],2),/重叠/);
});

test("显式合成用模拟服务，输出独立试听目录，不改正式媒体",t=>{
  const dir=workspace(t);
  mkdirSync(join(dir,"app/scripts"),{recursive:true});
  cpSync(resolve(here,"../app/scripts/minimax.mjs"),join(dir,"app/scripts/minimax.mjs"));
  mkdirSync(join(dir,"authoring"));
  for(const file of ["model.mjs","media.mjs","render.mjs","course.mjs"])cpSync(join(here,file),join(dir,"authoring",file));
  writeFileSync(join(dir,"course.json"),JSON.stringify(example()));
  writeFileSync(join(dir,"mock.mjs"),`
    globalThis.fetch=async (url,opts)=>{
      const data=JSON.parse(opts.body);
      if(!data.text.includes("月兔邮递员") || !data.text.includes("<#0.6#>") || !String(url).endsWith("t2a_v2"))throw Error("unexpected payload");
      return Response.json({data:{audio:"4944330000"},base_resp:{status_code:0}});
    };`);
  const r=spawnSync(process.execPath,["--import","./mock.mjs","authoring/course.mjs","voice",".","--part=intro","--synthesize"],
    {cwd:dir,encoding:"utf8",env:{...process.env,MINIMAX_API_KEY:"fake",MINIMAX_API_URL:""}});
  assert.equal(r.status,0,r.stderr);
  const dest=r.stdout.split(/\r?\n/)[0].slice("本次试听目录 ".length);
  assert.equal(readFileSync(join(dest,"01/intro.mp3")).toString("hex"),"4944330000");
  assert.ok(!existsSync(join(dir,"media")));
});
