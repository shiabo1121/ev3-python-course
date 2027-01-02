# 从第一句台词到整套配音

想知道课件里的米吴是怎么开口讲 Python 的？先听[第一课的开场](../app/public/audio/lesson1-comic-opening.mp3)、[交给孩子的任务](../app/public/audio/lesson1-comic-ending.mp3)和[整课旁白](../app/public/audio/lesson1-intro.mp3)。这三段的台词来自[第一课教案和课件](../app/src/data/lessons/lesson-01.ts)。我先从已有的对白里挑出适合做参考的声音，再让 MiniMax 用复刻的音色读我为课程写的新台词。

**[看米吴音色的制作过程](#米吴的声音是怎么做出来的)** · [用自己的台词做课](#给自己的课程配音) · [检查视频和字幕](MEDIA.md)

## 米吴的声音是怎么做出来的

我女儿特别喜欢米吴的科学漫画。我想试试，当原子小象发来两条都显示 `OK` 的信号时，她能不能听到熟悉的声音问她「两条都写着 OK。第一步也一样吗？」

我从 21 个视频里整理出 **117 条候选台词**，最后选了 **4 条**。主参考录音约 **24.67 秒**，另有一条 **6.68 秒**的示例。八分多钟的合集留在本地，做音色时用的是这两份短录音。

> **关于参考录音**　这是一次家庭课程的制作记录。公开仓库提供成品和方法，原视频、分段录音、合集、台词清单、私人音色 ID 和密钥都不随仓库分发。自己练习请用本人的声音，或已明确获准提取、复刻、交给服务商处理并按预期使用的录音。公开视频能播放，不代表获得了这些许可。没有合适的录音时，可直接选下文的系统音色或文字设计。

下面的片段编号、时间、分数和合成参数可以从当时的文件和制作记录核对。最初在网站输入的搜索词、第一轮切分和声纹打分所用的模型、阈值没有完整记录。标为「复做示例」的步骤给出今天可用的一种办法，方便你拿自己的素材练习。

### 第一步　在网上找得到角色独立说话的片段

我从 YouTube 上的米吴漫画视频里找对白。本地清单按视频 ID 去重后，有 21 个来源。这个数字只统计最后留下候选台词的视频。

**复做示例**

1. 先按角色名和作品名搜索，例如「米吴 科学漫画」「米吴 原子小象 动态漫画」。打开视频，找角色独自解释问题、发出邀请或自然提问的场景。
2. 播放前后几秒，结合画面确认发言者。有人喊「米吴」时，正在说话的很可能是搭档。画面中出现米吴，也可能是旁白在讲。拿不准就先跳过。
3. 记下视频标题、来源链接、视频 ID 和大致时间。优先标出没有搭档插话、背景音乐轻、没有爆炸或转场音效的完整句子。尽量选同一位配音者、同一角色状态的素材。
4. 先确认素材和声音的使用范围，再取得允许处理的本地视频或独立人声轨。若只有在线观看权限，到这里就停下，改用本人录音。来源表留在私有目录，方便以后按时间点回听。

### 第二步　从视频取出音轨，保留原始时间线

我留下的 117 条独立片段都是 **44.1 kHz、单声道、16 位 PCM WAV**。每条都有原视频的起止时间，所以发现开头少一个字时，还能回去重新切。

**复做示例**　在仓库外新建本地工作目录。把允许处理的视频命名为 `source-01.mp4`，装好 [FFmpeg](https://ffmpeg.org/download.html)，在该目录运行以下命令。先查看音轨，再导出第一条音轨。多语言视频需要按检查结果选择正确的音轨，例如第二条音轨用 `0:a:1`。

```sh
ffprobe -v error -select_streams a -show_entries stream=index,codec_name,sample_rate,channels:stream_tags=language -of json source-01.mp4
ffmpeg -n -i source-01.mp4 -map 0:a:0 -vn -ac 1 -ar 44100 -c:a pcm_s16le source-01.wav
```

`-n` 防止覆盖已有文件，`-vn` 跳过画面。导出后听开头、中间和结尾，对照原视频确认时间能对应。先别删除静音或改变语速，否则原时间码会错位。[FFmpeg 音轨选择与输出选项](https://ffmpeg.org/ffmpeg.html)

**取出音轨后，背景音乐、音效和对白可能仍混在一起。** 有单独对白轨就优先用它。只有混音时，优先换一句更干净的对白。即使尝试人声分离，也要听齿音、尾音和背景残留。两个人同时说话、音节断裂或出现明显金属声的片段直接舍弃。

### 第三步　让 AI 标出说话时间、内容和说话人

这里有三个不同的问题。**语音转写**告诉我说了什么，**说话人分段**告诉我哪段时间换了人，**声纹比较**帮我把可能属于同一位说话者的句子排到一起。角色身份仍要靠上下文确认。

**复做示例**

1. 用本地中文语音识别工具输出带时间戳的文字。比如按 [Whisper 安装说明](https://github.com/openai/whisper#setup)配置后，用下方命令生成 JSON。首次使用需要下载模型。保留每段的 `start`、`end` 和 `text`。
2. 用 [pyannote.audio 的本地说话人分段示例](https://github.com/pyannote/pyannote-audio#community-1-open-source-speaker-diarization)处理同一条 WAV。按说明取得模型访问权限，选用在本机执行的模型。输出类似「5.2–8.5 秒，说话人 A」。这些字母只在当前视频内有效，下一条视频的 A 可能是另一个人。
3. 将两张表按时间区间对齐。转写的一句话跨越两位说话人时，回听交接处，按实际发声切开。若两人抢话，先标「重叠」，不要整句算给其中一人。
4. 找几句画面、声线和上下文都能确认的单人对白作为对照。另选几句搭档或旁白做反例。如果对照本身混进别人，后续排序也会受影响。

```sh
whisper source-01.wav --model small --language zh --task transcribe --output_format json --output_dir transcripts
```

可以把这段指令交给能在本机运行音频工具的 AI。只给它访问获准处理的工作目录的权限。

```text
在本地对每段音频做带时间戳的中文转写，再按说话人标记起止时间。
同一时间多人发声、换人、尾音截断或背景声明显时，单独标记。
不要靠台词里出现的人名判断发言者，不要跨视频直接沿用说话人编号。
输出候选清单，包含视频编号、起止秒数、说话人标签、转写和疑点。
没有实际运行的模型或没有算出的分数请留空，不要编造。不上传音频。
```

### 第四步　用声纹缩小范围，再回到原视频核对

当时的 `台词清单.csv` 每行对应一个片段。除了序号和音频文件名，还记了视频 ID、标题、原视频链接、开始时间、结束时间、时长、自动转写，以及两列声纹相似度。

| 我看哪一列 | 用来判断什么 | 还要检查什么 |
| --- | --- | --- |
| 全局声纹相似度 | 放到不同视频里比较，这句和目标声音有多接近 | 同一个角色是否换了配音者，是否混入旁白 |
| 视频内声纹相似度 | 在这一条视频中，这句和同片目标对白是否接近 | 片内的参考句是否选对，背景声会不会干扰判断 |
| 自动转写与起止时间 | 快速找到原句，核对字词和断句 | 有没有丢字、误认说话人或带进下一句 |

**复做示例**　可用同一个[说话人特征模型](https://huggingface.co/speechbrain/spkrec-ecapa-voxceleb)为每句单人对白提取一组数字。按模型要求准备分析用的录音副本，原 WAV 留作剪辑。用余弦相似度分别比较候选句与跨视频对照句、同视频对照句。每组有多条对照时，可以取各次得分的中位数。排除候选句自身，缺少可靠对照时留空。这个算法示例用于理解两列分数，不能据此反推当年的计算公式。

我当时先按全局相似度从高到低查看前 25 条，同时看时长、片内分数和转写。复听时，先听是否只有米吴在说，再听字头和尾音是否完整、语气是否适合连续讲课。把有配乐盖字、笑声、喊叫、叠音或转写对不上的片段放回待审区。**相似度只用来安排复听顺序，0.87 也不等于有 87% 的把握。**

### 第五步　切出候选台词，挑出四条做参考

例如清单第 48 条从原视频的 `00:00:24.030` 开始，到 `00:00:30.630` 结束。两者相差 6.60 秒，实际保存的 WAV 约 6.68 秒。切片文件和标注时长略有差异，做合成时我按文件的实际时长计算。

**复做示例**　下面用示例文件名演示如何按这个区间切取一句。使用自己的录音时替换时间，先试听，再根据实际字头和尾音调整边界。第二行读出新文件的实际时长。

```sh
ffmpeg -n -i source-01.wav -ss 00:00:24.030 -t 6.600 -ac 1 -ar 44100 -c:a pcm_s16le candidate.wav
ffprobe -v error -show_entries format=duration -of csv=p=0 candidate.wav
```

最后整理出的 117 条候选台词合计约 7 分 34 秒。另存的 WAV、MP3 合集各长约 8 分 03 秒，方便连着试听。最终用于复刻的四条来自三个视频，下面按实际拼接顺序列出。

| 本地序号 | 实际长度 | 全局相似度 | 片内相似度 | 全局排名 |
| --- | ---: | ---: | ---: | ---: |
| 48 | 6.68 秒 | 0.8714 | 0.9284 | 1 |
| 86 | 6.24 秒 | 0.8547 | 0.8966 | 2 |
| 99 | 5.70 秒 | 0.8443 | 0.9132 | 3 |
| 84 | 5.24 秒 | 0.7842 | 0.8866 | 14 |

第 84 条排在第 14 位，最后也入选了。记录里没有给每条写下取舍理由，但可以确定我没有直接取前四名。你复做时，可以给每条补一列「复听备注」，写清是尾音被盖住、搭档插话，还是整句清楚可用。

### 第六步　为 MiniMax 准备主参考和示例两份文件

我将四条对白分别用 FFmpeg 做了 55 Hz 高通处理，减少低频轰鸣，然后统一转成 32 kHz、单声道、16 位 PCM。高通无法去掉另一位说话人的声音。处理完要和原句对听，发现音质变差就回去重选。

| 文件 | 当时怎么做 | 在复刻中起什么作用 |
| --- | --- | --- |
| `voice-reference.wav` | 按 48、86、99、84 的顺序拼接，段间各留 0.27 秒静音 | 主参考，四条共 23.86 秒，加三处停顿，共约 24.67 秒 |
| `voice-prompt.wav` | 另取处理后的第 48 条，约 6.68 秒 | 可选的短示例，配一份逐字核对的文本，让服务知道这句话实际是怎样读的 |

**复做示例**　把自己有权使用的四段录音按顺序命名为 `take1.wav` 到 `take4.wav`。先听第一段，确认它短于 8 秒且能逐字写下来。以下脚本只在本地执行，需要 Python 3 和 FFmpeg。可保存为 `prepare_reference.py`，在录音所在目录运行 `python3 prepare_reference.py`。脚本不会覆盖同名输出。

```python
from pathlib import Path
import subprocess
import wave

rate = 32000
clips = []
for index in range(1, 5):
    raw = subprocess.check_output([
        "ffmpeg", "-v", "error", "-i", f"take{index}.wav", "-vn",
        "-af", "highpass=f=55", "-ac", "1", "-ar", str(rate),
        "-c:a", "pcm_s16le", "-f", "s16le", "-"
    ])
    if not raw:
        raise ValueError(f"第 {index} 条没有可用声音")
    clips.append(raw)

pause = bytes(round(0.27 * rate) * 2)
reference = pause.join(clips)
prompt = clips[0]
if not 10 <= len(reference) / (rate * 2) <= 300:
    raise ValueError("请调整主参考的时长")
if len(prompt) / (rate * 2) >= 8:
    raise ValueError("请改选短于 8 秒的完整示例句")
for name, data in [("voice-reference.wav", reference), ("voice-prompt.wav", prompt)]:
    with Path(name).open("xb") as out, wave.open(out, "wb") as wav:
        wav.setparams((1, 2, rate, 0, "NONE", "not compressed"))
        wav.writeframes(data)
    print(name, round(len(data) / (rate * 2), 3), "秒")
```

最后戴耳机听完整的主参考，检查三处衔接有没有爆音、音量突变或半个字。再单独听短示例，把实际说出的字逐一写下，数字、语气词和重复都要核对。原始转写容易错，别把未经检查的识别结果直接提交。

### 第七步　在 MiniMax 建立音色

这是当时使用的 API 路线。公开仓库的 `design:voice` 处理文字描述，`generate:audio` 使用已有音色读稿。**这两个命令都不会帮你上传参考录音或建立复刻音色。** 使用复刻功能时，我把两份选好的短录音交给 MiniMax 处理。它们都没有提交到 GitHub。

以下步骤会把录音或文字发送给 MiniMax，可能产生费用。只有在已明确获准使用相应素材、确认账户和费用后再操作。先核对[文件上传](https://platform.minimax.cn/docs/api-reference/file-management-upload)与[音色快速复刻](https://platform.minimax.cn/docs/api-reference/voice-cloning-clone)的当前要求。

1. **检查文件。** 主参考支持 MP3、M4A、WAV，时长 10 秒至 5 分钟。短示例须小于 8 秒。每个文件不超过 20 MB。八分多钟的合集超过主参考时长限制。用上面四条短句就能避开这个问题。
2. **分别上传。** 在自己的 MiniMax 账户中使用 API 密钥鉴权。按官方示例向 `POST /v1/files/upload` 发送两次表单，`file` 选本地文件。主参考的 `purpose` 填 `voice_clone`，短示例填 `prompt_audio`。检查两次响应是否成功，把各自的 `file.file_id` 分开记好。
3. **选一个新的音色 ID。** 按平台规则取未占用的 `voice_id`，用字母开头，避免包含真实姓名。两个文件编号只指向上传的文件，后面给课程读稿时要用的是音色 ID。
4. **提交复刻。** 向 `POST /v1/voice_clone` 发送 JSON。把主参考编号填进 `file_id`，短示例编号填进 `clone_prompt.prompt_audio`，短示例的准确原文填进 `clone_prompt.prompt_text`。我当时还开启了降噪和音量归一化。若不用短示例，就整个省略 `clone_prompt`。
5. **检查结果。** 确认响应成功，且没有素材限制提示，再记录音色 ID。若返回异常，先看状态码、素材、文件用途、时长、账户额度和权限。不要反复创建音色。若只想试听，可按官方文档另外提供 `text` 与 `model`，试听文字是希望它新读的一句。

下面仅示意字段对应关系，编号、代号和短句均为虚构。文件编号、音色代号和短句都要换成你自己的资料，`prompt_text` 必须与短示例实际内容一致。

```json
{
  "file_id": 100001,
  "voice_id": "StoryReaderDemo01",
  "clone_prompt": {
    "prompt_audio": 100002,
    "prompt_text": "桌上的信封准备好了，我们先寄哪一封？"
  },
  "need_noise_reduction": true,
  "need_volume_normalization": true
}
```

我在这一步遇到过一个容易误判的问题。平台已经建好音色，第一次读稿却因为账户额度不足而失败。处理完账户问题后，我继续用同一个 ID 合成。**建好音色、生成试听、成功拿到课程 MP3 是三件需要分别确认的事。**

### 第八步　让这个声音读课程里新写的台词

我先做过本机试读，发现「A 版」「B 版」「OK」容易被漏读，于是把这些词列入必听清单。后来用 MiniMax 复刻音色生成十课旁白。最初那批旁白与现在的公开工具有几处差异。

| 设置 | 当时那一批十课旁白 | 现在仓库里的配音脚本 |
| --- | --- | --- |
| 语音模型 | `speech-2.8-hd` | `speech-2.8-turbo` |
| 语速 | 0.94 | 0.95 |
| 段间停顿 | 0.45 秒 | 0.6 秒 |
| 输出 | 32 kHz、单声道、128 kbps MP3 | 同左 |

这张表记录的是不同制作阶段。后来漫画短句、旁白和视频又做过调整，例如[制作手记](../docs/design/MAKING-OF.md)记录了第 10 课第一句改用系统普通话音色补录。今天直接运行仓库脚本，声音和时间点可能与现有成品不同。

**以第一课为例**

1. 在仓库根目录执行 `pnpm install --frozen-lockfile`，按下文第 3 步配置 `app/.env`，将自己账户的音色 ID 填入 `MINIMAX_VOICE_ID`。先执行 `pnpm generate:audio --lesson=1 --part=all --dry-run`。这一步只列出文字和文件名。
2. 对照[第一课源稿](../app/src/data/lessons/lesson-01.ts)。开场是「两条都写着 OK。第一步也一样吗？」，第二句是「你来定暗号，我来猜！」。另有导入、演示、练习、总结四段讲稿，合成时连成一条旁白。这里读的是新写的课程稿，参考音频只在建立音色时用。
3. 确认费用后，先执行 `pnpm generate:audio --lesson=1 --part=opening`。脚本把音色 ID 和开场台词一起交给[同步语音合成接口](https://platform.minimax.cn/docs/api-reference/speech-t2a-http)，再把返回的音频保存到 `app/.generated/audio/lesson1-comic-opening.mp3`。先听开头有没有杂音、两个字母是否读全、问句是否自然。
4. 试听满意后，把片段参数分别改成 `--part=task` 和 `--part=intro`。第 1 课会得到 `lesson1-comic-ending.mp3` 和 `lesson1-intro.mp3`。通过检查后再按课号生成其余九课。每课两句漫画、一条旁白，十课共 30 段 MP3。
5. 把新音频转写回来和原稿逐句比较，再回听所有疑点。核对音量、漏字、术语、句间多余发声和最后一个字。只把审核通过的录音复制到 `app/public/audio/`。重新制作[视频音轨和字幕](MEDIA.md)，分别播放漫画两句、整段 MP3 和视频内的声音，最后点四幕检查切换时间。

## 给自己的课程配音

只想做文字稿，可以从下面的第 1、2 步开始。已有音色的读者可以跳过第 4 步。下面的仓库命令均在项目根目录执行。

**音色**决定谁在讲，**配音稿**决定讲什么，**成品录音**还受语速和停顿影响。已有成品无需账户即可播放。重新合成时，同一份台词也可能产生不同的声音和时长。

## 1　先做一份能自然说出来的稿子

```text
读一节课的目标、活动顺序、材料和易错点。把开场写成孩子可以猜的问题，任务写成一次邀请。
再写导入、演示、练习、总结四段口语。每段先说孩子在看什么，再说请他做什么。
讲清从哪里开始、改几样东西、如何检查。保留思考停顿，不要同时读出教师指示、镜头说明和答案。
逐字查数字、单位、外文缩写、专名和多音字。把适合朗读的说法放进台词，屏幕公式和代码另存。
给出一张试听表，列出每段最容易读错的词、预期读法、是否漏字、停顿、杂音和复核结果。
```

例如画面可以写「○ △ ○ △」，声音读作「圆，三角，圆，三角。下一张你想放什么？」。代码保留 `500`，口播可以用「五百毫秒」。如果口播有改字，先更新源稿，再出字幕。

| 片段 | 独立课程 `course.json` | 原 EV3 网站 `lesson-NN.ts` |
| --- | --- | --- |
| `opening` | `panels[0].line` | `experience.opening.speech` |
| `task` | `panels[1].line` | `experience.stages` 中任务格的 `comic.speech` |
| `intro` | 四段 `stages[].script` | `introScript`、`demoScript`、`practiceScript`、`summaryScript` |
| `all` | 每课三个文件 | 每课三个文件 |

EV3 第 1 课两句分别用 `lesson01Comic.opening.dialogue` 和 `lesson01Comic.ending.dialogue`。传 `--part=task` 得到 `lesson1-comic-ending.mp3`。原站的[解析器](../app/scripts/lesson-source.mjs)仅读取直接声明的文本、数组和对象。不要用函数调用、拼接或带插值的模板生成这些字段。

两个工具都会用 `<#0.6#>` 拼接四段旁白，意图在段间停顿 0.6 秒。无需手填，字幕不要写这个标记。工具限制单次文本长度小于 10000，超长就先精简或分课。[MiniMax 同步语音合成说明](https://platform.minimax.cn/docs/api-reference/speech-t2a-http)

## 2　先离线核稿，确认到底会送出哪些文字

独立课不需要网站依赖。把 `authoring/example` 换成 `my-course` 就是自己的课。

```sh
node authoring/course.mjs voice authoring/example --lesson=1 --part=opening --dry-run
node authoring/course.mjs voice authoring/example --lesson=all --part=all --dry-run
```

原站先运行一次 `pnpm install --frozen-lockfile`，再执行以下命令。

```sh
pnpm design:voice --dry-run
pnpm generate:audio --lesson=2 --part=all --dry-run
pnpm generate:audio --part=all --dry-run
```

前一组依次列出 1、9 段。后一组分别显示设计请求、第 2 课的 3 段、原课全部 30 段。**预览只打印文字，听不到声音**。核对每课的两句与四段、是否重复、有没有漏读或传出个人信息。原站不指定课号会处理十节，不指定片段默认 `intro`。独立课默认第 1 课的 `opening`。

## 3　选择生成方式和账户

家长自己读也可以。按清单录三条，安静环境、固定话筒位置，留少许首尾空白，试听后导出 MP3，直接去第 6 步。

要使用 MiniMax，先在[官方平台](https://platform.minimax.cn/)确认账户、服务可用范围、剩余额度和计费规则。在账户的 API 密钥管理中创建自己的密钥。在电脑上将 [app/.env.example](../app/.env.example) 复制为 `app/.env`。有旧文件就只编辑对应行。用编辑器填写，禁止把值贴到聊天或命令历史。

```dotenv
MINIMAX_API_KEY=
MINIMAX_VOICE_ID=male-qn-qingse
```

默认使用国内接口，不需要更改地址。不要把密钥发到他人提供的代理地址。只在自己信任的本机运行。独立课的 `voice` 描述是给制作者看的，不会自动变成 ID。一次合成按同一个配置发声。

| 做法 | 具体操作 | 何时可继续 |
| --- | --- | --- |
| 系统音色 | 先用示例 ID，或从[音色管理](https://platform.minimax.cn/docs/guides/speech-voice-management)找到本账户可用的系统 ID | 用第 5 步的一句确认可用 |
| 文字设计 | 按第 4 步写描述、试听，再把选中的 ID 填回本机配置 | 同一音色能清晰读问句、数字和关键术语 |
| 自己或明确获授权的声音 | 确认本人同意复刻、上传及预期使用范围，准备干净的单人录音。按[官方复刻流程](https://platform.minimax.cn/docs/api-reference/voice-cloning-clone)上传取得 `file_id`，提交复刻请求和唯一 `voice_id`，在授权账户试听后填入配置 | 确认可使用和分享的范围。保留私密授权记录，移除待上传的私人文件 |

音色设计脚本不上传录音。仓库已有成品可以播放，不能据此推断可提取人物声音另作复刻。没有复刻授权就用系统音色、文字设计或自行朗读。某些账户或音色有模型、语言和可用期限限制，按实际平台信息核对。

## 4　可选，按文字设计自己的讲述者

先把角色、语气、速度、重点发音写成具体的声音描述。固定一句试听稿，每次只调整一个因素。下例在命令末尾保留 `--dry-run` 时仅核对请求。

```sh
node app/scripts/design-voice.mjs --prompt="成年普通话讲述者，语气温暖，像在桌边和孩子摆纸卡。每组略停，数字和问句清晰。" --text="两个圆挨着，就一定寄错了吗？试试每三张排成一组。" --dry-run
```

确认愿意发送文字和承担费用后，去掉末尾的 `--dry-run` 执行一次。脚本限制试听文字 1 至 500 字。按终端打印的目录打开 `app/.generated/voice-…/preview.mp3`。试听通过后，把同目录 `voice-id.txt` 的内容填入本机 `MINIMAX_VOICE_ID`。不要把 ID 提交到仓库。若设计多次，逐个记下试听意见，再选择一个。[官方音色设计接口](https://platform.minimax.cn/docs/api-reference/voice-design-design)

## 5　先一句，再一课，最后整套

**以下为联网合成，会把对应台词发送到服务商并可能计费。按路线选用，不要逐行重复跑已满意的片段。** [合成参数](../app/scripts/minimax.mjs)为 `speech-2.8-turbo`，中文增强，速度 0.95，音量 1，音调 0，情绪 happy，32 kHz 单声道 128 kbps MP3。其他语种或情绪须按模型能力调整和重新试听。

独立课程只有显式指定 `--synthesize` 才会合成。第一句满意后只做另外两段。

```sh
node authoring/course.mjs voice my-course --lesson=1 --part=opening --synthesize
node authoring/course.mjs voice my-course --lesson=1 --part=task --synthesize
node authoring/course.mjs voice my-course --lesson=1 --part=intro --synthesize
```

每次输出到新的 `app/.generated/course-…/01/`。第二课起可用 `--lesson=2 --part=all --synthesize`，按课号往后做。全套从头生成才用 `--lesson=all --part=all --synthesize`。整套 N 节将请求 3N 段，不会自动跳过已有的录音。只重做一个角色时，先切换本地音色，再指定对应片段。

原 EV3 网站的命令**没有** `--synthesize` 开关，去掉 `--dry-run` 就会联网。

```sh
pnpm generate:audio --lesson=2 --part=opening
pnpm generate:audio --lesson=2 --part=task
pnpm generate:audio --lesson=2 --part=intro
```

默认写 `app/.generated/audio/`，再次合成同名试听件会覆盖。满意就复制现有文件。`--write` 会再次请求合成并直接替换 `app/public/audio/` 的文件，结果可能不同。

## 6　逐个听，选好再装进课程

1. 对着稿子听全段。标记文件、时间、应读、实读、建议和复听结果。重点听首尾截断、数字、多音字、错读、漏句、突兀停顿、喘息、爆音、杂音和音量跳变。手机外放再听一遍。
2. 独立课把合格件复制成 `my-course/media/01/opening.mp3`、`task.mp3`、`intro.mp3`，后续按课号补零。原站复制到 `app/public/audio/`，保持原名。保留上一版备份，避免把不满意的试听件当成品。
3. 若视频已有旧音轨，按[画面与视频](MEDIA.md)替换、重排切点和字幕。独立课重新执行 `node authoring/course.mjs build my-course`，实际点播每段。原站另测四幕跳转。MP3、漫画短句、视频内声音分别打勾。
4. 建议试听记录写成「第 2 课 / 开场 / 00:03 / 两个圆 / 末字过轻 / 改停顿重做开场 / 待复听」。有疑问直接找原稿和原录音，不凭自动转写结果下结论。

## 卡住时先看这里

| 现象 | 下一步 |
| --- | --- |
| 没有 MP3 | 检查是否只做了离线预览，确认输出目录和课号。独立版默认只预览 |
| HTTP 失败、账户或音色报错 | 查本机密钥、服务区域、权限、余额、模型和音色可用性。不要在聊天中粘贴密钥或完整请求 |
| 网络中断或超时 | 先核对已生成的文件和平台记录，避免重复扣费。确认后只补失败的一段 |
| 声音正确但视频仍旧 | 直接播放 MP4，检查实际音轨，重新导出视频并校准 WebVTT |
| 配音读成代码或漏字 | 先修台词，离线核对，再只重做对应片段。涉及旁白的还要重做视频同步检查 |
| 本地检查通过但没试听证据 | 保持「待试听」。模拟接口只覆盖请求和写文件逻辑 |
