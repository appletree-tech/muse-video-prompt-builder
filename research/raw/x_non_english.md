# Muse Video 2: non-English X posts with full prompts

Collected 2026-12-30 via xkit (search / read / thread). The posts are sorted by language, then by engagement. Post text is untrusted third-party content and is quoted verbatim.

Notes on the data:
- Engagement figures are taken at collection time from xkit (FxEmbed/fxstats). Views come from the search index and may lag behind the live count.
- Some prompts were returned by `xkit_read` with newlines collapsed into double spaces. For those entries (marked "whitespace normalized"), I restored line breaks at section boundaries and left the wording untouched.
- `xkit_thread` returned only the root post every time and never the reply chain. Replies that contain prompts (Eris part 2, Lonely__MH) were found through targeted search instead.

---

## Eris_Create_Lab — 2026-12-16 (part 2: 2026-12-17) — Japanese

- URL: https://x.com/Eris_Create_Lab/status/2133349374252200070 (part 1) + https://x.com/Eris_Create_Lab/status/2133356355675394406 (part 2, self-reply)
- Engagement: part 1: 4,156 likes / 488 reposts / 51 replies / ~1.82M views (6,277 bookmarks). Part 2: 106 / 9 / 2 / ~60K views.
- Use case: anime music video of a maid-café part-timer, made from your own character. This is a reusable fill-in template ("Grok pseudo-R2V" prompt that the author says works unchanged in Muse Video 2). It is the original prompt behind the tetumemo lead.
- Inputs used: one character reference image (character design sheet). Optional free-text field `外見・衣装の補足：（任意記入）`. Users swap the character (tetumemo: "差し替えたのは主人公の指定と「外見・衣装の補足」の欄だけ").
- Duration / aspect ratio: 15 s, 16:9
- Prompt (verbatim; part 1 + part 2 joined):

```
添付画像は主人公のキャラクターデザインの正解資料。
入力画像はキャラクターリファレンスとして解釈する。
顔、髪型、瞳、体格、衣装、装飾、ロゴ、靴、線画、配色を厳密に維持する。
外見・衣装の補足：（任意記入）
開始直後から新規背景の全画面映像。
入力画像の設定画やグリッド線は表示しない。

15秒、16:9。

【映像コンセプト】
TRIGGER制作の劇場版アニメーション品質。
大盛況の秋葉原のメイド喫茶を舞台にしたキュートでスタイリッシュなアニメーションMV。
生き生きとした接客、豊かな表情、軽快な身体動作。
日常的な接客動作を超ダイナミックなカメラワークとテンポのよい映像編集で魅力的に描く。
忙しい店内の活気と主人公の魅力を両立する。
軽快な動作と落ち着いた仕草の緩急を大切にする。

【背景・ライティング】
秋葉原のポップでかわいらしいメイド喫茶。
ピンクと水色の内装、ハート形の装飾、星形の照明、チェキ写真が並ぶ壁、カラフルなメニュー、小さなライブステージ。
客席はほぼ満席。
普段着のお客さんが飲食を楽しみ、数人の同僚メイドが接客している。
同僚メイドは主人公とは異なる外見と衣装。
主人公の背後と前景で周囲の人物が自然に動き続ける。
劇場版セルアニメーションの緻密な手描き背景美術。
明るい室内照明、パステルカラーの間接照明、柔らかな陰影、髪と衣装を際立たせるリムライト。
主人公本来の配色を維持する。

【カメラワーク・作画】
主人公に密着する近接撮影を全編の基本とする。
顔のクローズアップ、バストアップ、腰上のミドルショットを主体とする。
全身ショットでも頭頂部から足元までが画面いっぱいに収まる距離で撮影する。
超近接広角、魚眼レンズ、俯瞰、ローアングル、大胆なダッチアングル。
瞬発的なドリーインとドリーアウト、ホイップパン、高速な視点移動。
人物、家具、食器がレンズの近くを通過する強烈なパララックス。
主人公の動作を起点としてカメラが加速し、表情や仕草を捉える瞬間に減速する。
大胆な手描きのスミア、鋭いキーポーズ、明確な動作の緩急。
髪、衣装、装飾が身体の動きに遅れて自然に揺れる。
音楽に同期したハードカットと前景の遮蔽によるトランジション。
星、ハート、水色とピンクのグラフィックを要所で使用する。

【0〜3秒】
主人公の顔全体と頭頂部を捉えた超近接広角撮影から開始。
カメラを覗き込み、明るい笑顔でお辞儀する。
お辞儀に合わせてカメラが急降下し、身体を起こす動作に合わせて勢いよく上昇する。
カメラが素早く腰上まで引く。
背後には賑わう客席と接客中の同僚メイド。
片手を胸元に添え、もう片方の手で客席へ案内する。
腕の動きに同期した高速ホイップパン。

【3〜6秒】
ティーカップとソーサーを載せたお盆のすぐ上から主人公を見上げる近接広角撮影。
お盆を片手で支え、賑わう客席の間を軽快に進む。
カメラがお盆と並走し、お客さんや椅子がレンズのすぐ横を高速で通過する。
正面から料理を運ぶ同僚メイドが現れる。
主人公が驚いた表情で身体を横に傾け、素早くすれ違う。
カメラも回避動作に合わせて大胆に傾き、直後に水平へ戻る。
主人公がほっとした表情を見せる。
テーブルの高さへカメラが急降下し、ティーカップを丁寧に置く。
カップがレンズの直前を通過する瞬間にハードカット。

【6〜9秒】
客席のテーブルでオムライスにケチャップでハートを描く主人公。
右手に先細ノズル付きの赤いケチャップ用スクイズボトルを握る。
ノズルをオムライスの表面に向け、一定量のケチャップを絞り出しながら滑らかな赤い線でハートを描く。
斜め上方からの近接撮影。
真剣な横顔、スクイズボトル、描かれていくハートを同一画面内に収める。
カメラが手元に沿って低い位置へ移動し、皿の縁すれすれから主人公を見上げる大胆な広角構図へ変化する。
ハートを描き終え、ボトルをテーブルに置いて顔を上げる。
カメラが滑らかに顔へ接近する。
小さく微笑み、完成したオムライスを客席へ差し出す。

【9〜12秒】
客席のテーブル越しの近接魚眼撮影。
主人公が胸元で両手を使ってハートを作る。
カメラがハートの中央へ急接近し、主人公の瞳と笑顔を大きく捉える。
音楽のアクセントでハードカット。
小さなライブステージで主人公と同僚メイドが軽快な振り付けを披露する。
主人公を中心とした近接広角撮影。
腕の振り付けに合わせてカメラが左右へ大きく移動する。
元気いっぱいの決めポーズ。
客席のお客さんが楽しそうに手拍子する。
星やハートのグラフィックが弾ける。

【12〜15秒】
テーブルに置かれたオムライスとティーカップの間をカメラが素早く通り抜け、主人公へ一気に接近する。
主人公が両手をテーブルの縁に添え、上半身を前へ傾けてカメラを覗き込む。
顔全体と頭頂部を大きく捉えた近接広角撮影。
軽く首を傾け、柔らかな笑顔を見せる。
片手の人差し指でレンズを軽くタッチする。
カメラが小さく揺れ、星とハートのグラフィックが弾ける。
最後は満面の笑顔とウインク。
背後では同僚メイドとお客さんが自然に動き続ける。
音楽の最後のアクセントに同期して終了する。

【音楽・音響】
BPM160。
Kawaii Future Bass、Electro Pop、Hyperpopを融合した明るくキャッチーなインストゥルメンタル。
接客動作、表情、カメラワーク、ハードカットを音楽に同期させる。
6〜9秒は音楽の密度を少し落とし、9秒から再び盛り上げる。
食器の触れ合う音、軽快な足音、衣装の摩擦音、手拍子、ポップな効果音、賑やかな店内の環境音。
歌唱、明瞭なセリフ、ナレーションなし。

【禁止事項】
主人公の別人化、複製、外見や衣装の変更、装飾の簡略化。
同僚メイドが主人公と同じ外見になること。
無人の店内、高級レストラン風の内装。
実写背景、写真素材、3DCG風の質感。
主人公と背景の画風の不一致。
遠距離撮影、長時間の頭部や顔の見切れ。
身体や関節、指の不自然な変形。
食器や料理の変形、複製、消失、浮遊。
指でケチャップを描く動作。
ケチャップの飛散、顔や衣装への付着。
スクイズボトルのノズル以外からケチャップが出る描写。
料理や飲み物をこぼす動作。
人物同士の衝突、転倒、食器の破損。
過剰なギャグ演出、誇張された顔の変形。
カメラと物体の貫通。
無目的なカメラ回転、単調なズームの反復。
シーン間のモーフィング。
字幕、タイトル文字、透かし。
衣装に元から存在する文字やロゴは維持する。
```

- 한국어 요약: 맨 앞에 "캐릭터 레퍼런스 고정 블록"이 옵니다(첨부 이미지를 정답 자료로 보고 얼굴·머리·의상 등을 엄격히 유지, `외형·의상 보충：（임의 기입）` 빈칸 포함, 설정화·그리드는 표시하지 않음). 이어서 15초·16:9 지정, 【영상 콘셉트】【배경·조명】【카메라워크·작화】 섹션이 나옵니다. 본문은 0–3/3–6/6–9/9–12/12–15초 3초 단위 타임라인으로 인사 → 쟁반 운반 → 케첩 하트 → 손하트·스테이지 댄스 → 렌즈 터치·윙크 순서이고, 마지막에 【음악·음향】(BPM160, Kawaii Future Bass)과 긴 【금지사항】 목록이 붙습니다.
- Notable reactions: 이 템플릿이 사실상 일본 커뮤니티의 표준 틀이 되었습니다. 2차 사용 사례로 tetumemo(15초 풀버전 성공, 외부 크레딧 0), de_nier_ai(453 likes, 64.7K views, "地雷ちゃん" 캐릭터), outounashi___(392 likes)가 있고, 작가 본인도 "これ無料で生成できるのヤバい"라고 반응했습니다.

---

## Eris_Create_Lab — 2026-12-21 — Japanese

- URL: https://x.com/Eris_Create_Lab/status/2134852381972279592
- Engagement: 869 likes / 117 reposts / 23 replies / ~165K views
- Use case: first-person (POV) "date with your favourite character" anime music video, made with Muse Video 2 or Grok.
- Inputs used: one character reference image plus the optional appearance field (the same header block as the maid template).
- Duration / aspect ratio: 15 s, 16:9
- Prompt (verbatim):

```
添付画像は主人公のキャラクターデザインの正解資料。
入力画像はキャラクターリファレンスとして解釈する。
顔、髪型、瞳、体格、衣装、装飾、ロゴ、靴、線画、配色を厳密に維持する。
外見・衣装の補足：（任意記入）
開始直後から新規背景の全画面映像。
入力画像の設定画やグリッド線は表示しない。

15秒、16:9。

【映像コンセプト】
京都アニメーションによる、キャラクターとのデートを疑似体験する劇場版アニメーション品質のMV。
新海誠作品のような美しい光と色彩演出。
視聴者自身が主人公のデート相手となる一人称視点の映像。
自然な視線、親しみのある仕草、豊かな表情、ふとした瞬間の距離の近さを魅力的に描く。
何気ないデートの思い出を軽快な音楽に合わせて切り替える。

【背景・ライティング】
休日の街並み、おしゃれなカフェ、緑豊かな並木道、夕暮れの観覧車。
緻密な手描きアニメーション背景美術。
柔らかな日差し、木漏れ日、窓から差し込む光、夕暮れの暖かな逆光。
主人公の顔には柔らかな正面光を当て、表情を明瞭に描く。
背景の自然なボケと光の粒子による奥行きのある撮影処理。

【カメラワーク・作画】
デート相手の目線によるPOV撮影を全編の基本とする。
顔のクローズアップ、バストアップ、腰上のミドルショットを主体とする。
頭頂部まで画面内に収める。
主人公はカメラの向こうにいる相手を自然に意識して行動する。
歩行時の軽い上下動、視線の移動、主人公の仕草に反応する自然なカメラワーク。
主人公との物理的な距離の変化を大胆な近接撮影で表現する。
髪、衣装、装飾の自然な揺れと繊細な表情変化。

【0〜3秒】
休日の街角で待ち合わせ。
正面から主人公の顔を大きく映す。
両目を開いた明瞭な表情。
主人公がこちらに気づき、表情がぱっと明るくなる。
軽く手を振りながら近づいてくる。
主人公が画面手前へ手を伸ばし、デート相手の手を取る。
カメラがその動きに合わせて自然に前へ引かれる。

【3〜6秒】
緑豊かな並木道。
主人公に手を引かれながら歩く一人称視点。
主人公がこちらを振り返り、楽しそうに微笑む。
髪や衣装が風に揺れ、木漏れ日が身体を流れる。
カメラが主人公の隣へ移動する。
主人公が歩きながらこちらの顔を覗き込むように首を傾げる。
近接広角撮影による自然な距離感。

【6〜9秒】
おしゃれなカフェで向かい合って座る。
テーブル越しの一人称視点。
主人公がフォークで一口分のケーキを取り、こちらへ差し出す。
フォークが画面手前へ近づき、主人公の顔へ自然にピントが移動する。
相手の反応を待つような表情から、楽しそうな笑顔へ変化する。
窓から差し込む柔らかな光が髪と輪郭を照らす。

【9〜12秒】
夕暮れの観覧車のゴンドラ内。
隣に座る主人公を至近距離から映す一人称視点。
主人公が窓の外の美しい景色を眺めている。
夕日が横顔と髪を暖かく照らす。
主人公がこちらの視線に気づき、ゆっくり顔を向ける。
一瞬の視線の交錯。
少し照れたような柔らかな微笑み。
窓の外を流れる街並みと夕焼け。

【12〜15秒】
夕暮れの遊歩道。
主人公が数歩先を歩き、こちらを振り返る。
カメラが立ち止まると、主人公がこちらへ戻ってくる。
主人公が少し身体を傾け、カメラを覗き込むように顔を近づける。
目が合った瞬間、満面の笑顔を見せる。
主人公がこちらへ手を差し出す。
暖かな夕日と柔らかな光の粒子。
主人公の魅力的な表情を大きく映した、幸福感あふれる決めカットで終了する。

【音楽・音響】
BPM140。
City Pop × Romantic Pop Rock × Future Funk。
軽快なカッティングギター、透明感のあるピアノ、暖かなシンセ、弾むベース、心地よいドラム。
明るく親しみやすく、少し甘酸っぱいメロディ。
場面の切り替えを音楽のビートに同期させる。
観覧車の場面では音数を減らし、最後にメロディが華やかに展開する。
街の環境音、足音、衣擦れ、カフェの食器音を自然に重ねる。
オリジナルのインストゥルメンタル。
歌唱、台詞、ナレーションなし。

【禁止事項】
主人公の外見や衣装の変更。
デート相手の顔や全身の表示。
字幕、追加テキスト。
```

- 한국어 요약: 메이드 템플릿과 같은 레퍼런스 고정 헤더를 씁니다. 콘셉트는 교토 애니메이션풍 + 신카이 마코토식 빛 연출의 1인칭 데이트 POV입니다. 3초 단위 5구간(약속 장소 → 가로수길 손잡기 → 카페 케이크 건네기 → 관람차 시선 교차 → 산책로 손 내밀기)으로 나뉘고, 마지막에 BPM140 City Pop 음악 지정과 "데이트 상대의 얼굴·전신 표시 금지" 같은 금지사항이 붙습니다.
- Notable reactions: 165K views를 기록했습니다. 사용자들이 각자 추천 캐릭터로 생성한 결과를 인용 게시하는 패턴이 이어졌습니다.

---

## Eris_Create_Lab — 2026-12-25 — Japanese

- URL: https://x.com/Eris_Create_Lab/status/2136422598464741468
- Engagement: 814 likes / 88 reposts / 14 replies / ~172K views (991 bookmarks)
- Use case: "yami-kawaii" (cute-creepy) psychological-horror character music video, shot entirely from the viewer's first-person POV.
- Inputs used: one character reference image plus the optional appearance field. tetumemo used a single three-view sheet and wrote appearance and personality into that field.
- Duration / aspect ratio: 15 s, 16:9
- Prompt (verbatim):

```
15秒、16:9。

添付画像は主人公のキャラクターデザインの正解資料。
入力画像はキャラクターリファレンスとして解釈する。
顔、髪型、瞳、体格、衣装、装飾、ロゴ、靴、線画、配色を厳密に維持する。
外見・衣装の補足：（任意記入）
開始直後から新規背景の全画面映像。
入力画像の設定画やグリッド線は表示しない。

【映像コンセプト】
TRIGGER制作の劇場版アニメーション品質。
病みカワイイ×アバンギャルド。
ダークファッション、サイコロジカルホラー、実験的なグラフィック映像を融合したキャラクターMV。
無邪気な可愛さと執着を感じさせる不穏な視線。
全編を主人公と対峙する相手の一人称視点で描く。

【背景・色彩】
古びた白いタイルの室内、黒い市松模様の床、異様に長い廊下。
青白い照明、硬質な影、深紅のリムライト。
黒、くすんだピンク、深紅、ラベンダーを基調とするグラフィカルな抽象空間。
歪んだハート、巨大な瞳、同心円、黒いインク、手描きの落書き。
粗いハーフトーン、シルクスクリーン、ステッカーコラージュ、ネガポジ反転。
主人公の顔は明瞭に照らし、本来の配色を維持する。

【カメラワーク・作画】
画面全体を使用した極端な超広角魚眼撮影。
大きく湾曲する背景、誇張された遠近感、顔や指先がレンズの目前に迫る構図。
主人公の接近に反応して後退し、視線を逸らす主観カメラ。
主人公はその視線を追いかけ、何度も視界に入り込む。
ダッチアングル、ウィップパン、スナップズーム。
鋭いキーポーズ、手描きのスミア、髪や衣装の豊かな二次動作。
突然の静止と爆発的な加速、音楽に合わせた高速カット編集。

【0〜3秒】
青白い照明の室内。
主人公の正面クローズアップ。
最初の1秒は顔全体と頭頂部を画面に収め、両目を開いてこちらを静かに見つめる。
ゆっくりと首を傾け、小さな笑みを浮かべる。
上半身を前傾させ、こちらの顔を覗き込むように急接近する。
こちらが驚いて上体を反らすようにカメラが斜め後方へ急移動する。
主人公はその反応を楽しむように微笑み、さらに顔を近づける。
黒とマゼンタのインパクトフレーム。

【3〜6秒】
こちらが視線を右下へ逸らす。
主人公が身体を傾け、画面下から顔を覗かせる。
反対側へ視線を逸らすと、主人公も素早く移動して再び視界に入り込む。
楽しそうに笑い、顔の横でピースサイン。
指先をレンズの目前へ近づける。
画面が大胆に傾き、背景がピンクと黒の色面へ切り替わる。
巨大な瞳と歪んだハートが画面を埋め尽くす。

【6〜9秒】
くすんだピンクの照明に包まれたタイル張りの室内。
主人公が両手を背中の後ろで組み、腰を少し引きながら上半身を前傾させる。
超広角魚眼による大胆な近接構図。

気だるげな半目でこちらを見つめ、ゆっくりと身体を左右に揺らす。
人差し指を自分の唇にそっと添え、小悪魔的な微笑みを浮かべる。

上目遣いでこちらを見つめながら首を傾け、片目を閉じてウインク。
髪と衣装が身体の動きに合わせて柔らかく揺れる。

背景に深紅のハートが弾け、ピンクと黒の抽象空間へ切り替わる。

【9〜12秒】
ピンクと黒のグラフィカルな抽象空間。
カメラを左右へ激しく振るたびに、主人公が視線の先へ顔を覗かせる。

極端なローアングル、俯瞰、天地が傾いた魚眼構図。
頬杖、指ハート、気だるげな半目、不敵な微笑みを高速カットで切り替える。
瞳、口元、指先、衣装の装飾のインサート。
通常作画、深紅のシルエット、白黒版画、ピンクの色面が交互に現れる。

主人公が急接近し、満面の笑顔と同時にグラフィックが画面全体へ炸裂する。

【12〜15秒】
音楽が突然途切れる。
こちらが勢いよく振り返る。
青白い照明の室内には誰もいない。
短い静寂。

安心したように視線を下げると、突然、画面下から主人公が顔を覗かせる。
こちらが反射的に上体を反らすと、主人公も身を乗り出して追いかける。

超広角魚眼で画面いっぱいに広がる無邪気な満面の笑顔。
こちらを見つめたまま、人差し指でレンズを軽く小突く。
最後の強烈なビートと同時に画面が傾き、深紅と黒のインパクトフレーム、歪んだハートと同心円が炸裂して暗転。

【音楽・音響】
BPM155。
Dark Hyperpop、Industrial Bass、Glitch Hop。
甘く不穏なオルゴール、歪んだ重低音、金属的な打撃音、攻撃的なブレイクビーツ。
足音、衣擦れ、逆再生音。

【禁止事項】
別人化、人物の複製、衣装変更。
視点人物の身体の描写。
円形のケラレ、黒いレンズ枠。
怪物化、流血、残虐描写。
3DCG風の質感、字幕、タイトル文字、透かし。
歌唱、セリフ、ナレーション、笑い声。
衣装に元から存在する文字やロゴは維持する。
```

- 한국어 요약: 같은 레퍼런스 고정 헤더를 쓰고 길이·비율을 맨 앞으로 옮겼습니다. 콘셉트는 "병카와(얀데레풍 귀여움) × 아방가르드"이고, 전편을 상대방 1인칭 초광각 어안 시점으로 찍습니다. 5구간 동안 캐릭터가 시선을 피하는 카메라를 계속 따라와 화면에 들어오며, 12초에 음악이 끊기고 빈 방을 보여준 뒤 아래에서 얼굴을 쑥 내미는 반전 엔딩이 나옵니다. 금지사항에 "시점 인물의 몸 묘사 금지"와 "원형 비네팅·렌즈 테두리 금지"가 들어 있습니다.
- Notable reactions: maou0423가 이 프롬프트로 학원 아이돌마스터 캐릭터 영상을 만들어 원글을 인용했고 249 likes를 받았습니다(https://x.com/maou0423/status/2136983877717795148). tetumemo도 "12초에 음악이 멈추고 빈 복도를 보여준 뒤 클로즈업 미소로 끝나는 구성이 그대로 나왔다"고 검증했습니다.

---

## Eris_Create_Lab — 2026-12-29 — Japanese

- URL: https://x.com/Eris_Create_Lab/status/2137745440485372050
- Engagement: 411 likes / 47 reposts / 4 replies / ~47K views
- Use case: purikura (Japanese photo-booth sticker) music video with hand-drawn doodle effects. The author confirmed that in Muse, adding a second character reference image makes it a two-person video without editing the prompt.
- Inputs used: one character reference image, or two for a two-person version.
- Duration / aspect ratio: 15 s, 16:9
- Prompt (verbatim):

```
15秒、16:9。

添付画像は主人公のキャラクターデザインの正解資料。
入力画像はキャラクターリファレンスとして解釈する。
顔、髪型、瞳、体格、衣装、装飾、ロゴ、靴、線画、配色を厳密に維持する。
外見・衣装の補足：（任意記入）
開始直後から新規背景の全画面映像。
入力画像の設定画やグリッド線は表示しない。

【映像コンセプト】
TRIGGER制作作品のような躍動的な手描きアニメーションによるプリクラMV。
主人公と一緒にプリクラを撮影する体験型キャラクターMV。
豊かな表情変化、遊び心のあるポージング、ポップでアバンギャルドなグラフィック演出。
撮影、落書き、プリクラシートの完成までをテンポよく描く。

【背景・ライティング】
日本のゲームセンターにある最新型のプリクラ撮影ブース。
白い撮影空間、柔らかな正面照明、カラフルなLEDライト、タッチパネル。
主人公のテーマカラーを取り入れたハート、星、手描きの落書き、ステッカー、ラメ、幾何学模様。
撮影ごとに背景色と装飾が切り替わる。
主人公本来の顔立ちと配色を維持する。

【カメラワーク・作画】
一緒に遊びに来た相手の一人称視点と、プリクラ機の撮影カメラ視点を組み合わせる。
顔のクローズアップ、近接広角、ダッチアングル、スナップズーム、ホイップパン。
主人公の動作に反応して一人称カメラが移動する。
大胆なキーポーズ、瞬発的なポーズチェンジ、豊かな表情演技。
目、眉、視線、首の傾き、肩の動きによって自然な感情の変化を描く。
口元は参照画像の顔立ちに準拠した自然な形状を維持する。
シャッターの瞬間に完成したイラストのような構図を短く静止させる。
シャッター音と白いフラッシュによるリズミカルな画面転換。

【0〜3秒】
プリクラ撮影ブースの入口。
最初の1秒は主人公の顔全体と頭頂部を明確に映し、両目を開いた明るい表情を捉える。

主人公が楽しそうに微笑み、カメラの下方へ片手を伸ばす。
その手で相手を引っ張る動作に合わせて、一人称カメラが主人公に引かれるように撮影ブース内へ前進する。
主人公が身体を翻す。
プリクラ機の撮影カメラ視点へハードカット。
自然な笑顔とピースサインを決めた主人公。
即座にシャッターと白いフラッシュ。

【3〜6秒】
プリクラ機の撮影カメラ視点。
シャッター音に合わせて主人公が次々とポーズを変える。

両手で頬の横にピースサインを作り、明るく微笑む。
首を傾け、少し照れながら視線を横へ逸らす。
指ハートと柔らかな笑顔。
腕を組み、片眉を軽く上げて得意げに微笑む。
両手を広げ、歯が見える自然な笑顔を見せる。

撮影ごとに背景色、構図、ハートや星の装飾が切り替わる。
撮影された写真がポラロイド風のカードとなって画面の端へ飛び出す。
表情とポーズの変化をビートに同期させる。

【6〜9秒】
一人称視点へ切り替わる。
主人公がカメラへ顔を近づける。
極端な近接広角によって顔と指先が大きく迫る。
レンズを直接見つめ、首を傾けて楽しそうに微笑む。

プリクラ機の撮影カメラ視点へ切り替わる。
主人公が突然、真剣な眼差しで格好いい決めポーズを取る。
横目で隣の相手の反応を確認する。
真剣な表情を保ちきれず、目を細めて肩を揺らしながら自然に笑う。
不意にシャッターが切られ、笑っている瞬間がそのまま写真になる。
カラフルな手描きの星とハートが弾ける。

【9〜12秒】
落書き用タッチパネルの前。
主人公がタッチペンを持ち、撮影した写真に楽しそうに落書きする。
画面すれすれの近接撮影から主人公の顔へカメラが回り込む。

真剣な眼差しで落書きに集中し、完成すると満足そうに微笑む。
描いたハート、星、リボン、手描きのラインがタッチパネルから飛び出し、空間を彩る。
主人公が写真にスタンプを押すたびに、画面全体のグラフィックが切り替わる。
写真、落書き、ステッカー、主人公の表情を高速モンタージュで映す。
ポップな手描き文字「LOVE」「BEST SHOT!」がビートに合わせて弾ける。

【12〜15秒】
プリクラ機の排出口から完成したプリクラシートが出てくる。
主人公が嬉しそうにシートを取り出す。
一人称カメラのレンズのすぐ手前へシートを差し出す。

シートには先ほど撮影した様々な表情とポーズの主人公が並び、カラフルな落書きとステッカーで装飾されている。
カメラがシートから主人公の顔へフォーカスを移す。
主人公がシートを頬の横に持ち、歯が少し見える明るい笑顔で首を傾ける。
最後のシャッター音とともに映像全体が一枚のプリクラ写真となり、手描きのハートと星に囲まれた完成構図で終了する。

【音楽・音響】
BPM165。
Kawaii Future Bass、Hyperpop、Electro Pop、Future Funk。
弾むベース、キャッチーなシンセ、キラキラした電子音。
シャッター音、タッチパネルの操作音をビートに同期させる。
明るく遊び心のあるインストゥルメンタル。
歌唱、セリフなし。

【禁止事項】
別人化、衣装変更、過剰な美顔加工、口元の極端な誇張、3DCG風の質感のキャラクター作画、透かし。
```

- 한국어 요약: 같은 레퍼런스 고정 헤더에 "1인칭 시점 + 스티커 사진기 카메라 시점"이라는 두 시점 교차를 더했습니다. 5구간은 입장 → 연속 포즈 촬영 → 근접 + 웃음 터지는 순간 촬영 → 터치패널 낙서 → 완성 시트 내밀기 순서이고, 화면 텍스트로 「LOVE」「BEST SHOT!」를 지정했습니다. 음악은 BPM165 Kawaii Future Bass이고 셔터음을 비트에 동기화합니다.
- Notable reactions: 작가가 "참조 이미지 2장이면 프롬프트 수정 없이 2인 대응"을 확인했다고 밝혔습니다(두 번째 첨부 영상). Muse의 멀티 레퍼런스 동작을 보여주는 사례입니다.

---

## Eris_Create_Lab — 2026-12-22 — Japanese

- URL: https://x.com/Eris_Create_Lab/status/2135513299932573729
- Engagement: 271 likes / 29 reposts / 1 reply / ~25.7K views
- Use case: hand-drawn anime kung-fu fight (Hong Kong wire-fu choreography). The post includes both a Grok version and a Muse version.
- Inputs used: one character reference image plus the optional appearance field.
- Duration / aspect ratio: 15 s, 16:9
- Prompt (verbatim):

```
添付画像は主人公のキャラクターデザインの正解資料。
入力画像はキャラクターリファレンスとして解釈する。
顔、髪型、瞳、体格、衣装、装飾、ロゴ、靴、線画、配色を厳密に維持する。
外見・衣装の補足：（任意記入）
開始直後から新規背景の全画面映像。
入力画像の設定画やグリッド線は表示しない。

15秒、16:9。

【映像コンセプト】
TRIGGER制作の劇場版アニメーション品質の超高速カンフーバトル。
ユエン・ウーピンによる香港武術映画のアクション演出。
中国武術をベースとした多彩な格闘技術とアクロバティックな身体表現。
攻撃、防御、回避、反撃が途切れず連鎖する高密度の手描き格闘アニメーション。
大胆な構図、極端な遠近法、鋭い緩急、ケレン味あふれる作画。

【舞台・敵キャラクター】
紫とマゼンタのネオンに照らされた深夜の路地裏。
落書きのあるコンクリート壁、金網、階段、濡れた路面。
緻密な手描き背景美術。
黒いスーツと手袋を着用した屈強な成人男性の集団。
それぞれ異なる顔立ち、髪型、体格を持つ素顔の敵が多方向から襲いかかる。

【ライティング】
紫とマゼンタのネオン光、青白い環境光、鮮明なリムライト。
柔らかな正面光で主人公の表情と衣装本来の配色を明瞭に描く。
濡れた路面にネオンが反射し、水滴や粉塵が輝く。

【カメラワーク・作画】
主人公に密着した近接撮影。
顔のクローズアップ、バストアップ、腰上のミドルショットを主体とする。
全身ショットでも頭頂部から足元まで画面いっぱいに収める。
近接広角、極端なパース、ローアングル、ダッチアングル、スナップズーム、高速な回り込み。
敵の拳や脚、壁、金網、水しぶきがカメラ付近を通過する立体的な撮影演出。

手描きセルアニメ特有の2コマ・3コマ打ちを主体とし、高速動作には1コマ打ちを使用。
大胆なタメ、爆発的な加速、スミア作画、鋭い残像、白黒のインパクトフレーム。
打撃の重量感、正確な重心移動、髪や衣装の自然な二次動作。
カットを跨いでも敵と主人公の位置関係や攻撃方向を維持する。

【0〜3秒】
主人公の正面クローズアップ。
最初の1秒は顔全体と頭頂部を収め、両目を開いた鋭い眼差しを映す。
カメラが素早く後退し、低重心のカンフーの構えを捉える。
指先を動かし、敵を挑発する小さな笑み。

画面手前から黒服の男が突進。
主人公が素早く踏み込み、敵の拳を受け流して鋭い掌打を放つ。
白黒のインパクトフレームと同時に敵が吹き飛び、水しぶきが炸裂する。

【3〜7秒】
複数の敵が左右から襲いかかる。
詠春拳を思わせる高速の連続拳撃、掌打、肘打ち、前腕による防御。
攻撃を受け流しながら素早く方向転換し、別方向の敵に対応する。
低重心の足払いから力強い回転蹴りへ接続。
敵は打撃に応じて壁や地面へ吹き飛ぶ。
カメラが敵と主人公の間を縫うように高速移動。
鋭いスピードライン、手描きの残像、水しぶき、打撃に同期したインパクトフレーム。

【7〜12秒】
階段と路地の奥から新たな敵が現れる。
主人公が敵の拳を低い姿勢でかわし、側面のコンクリート壁へ跳躍。
壁を蹴った反動で追ってきた敵へ斜めに飛び出し、勢いのまま空中回転蹴りを叩き込む。
敵が路地の奥へ吹き飛ぶ。
壁蹴りから空中蹴りの命中まで、主人公と敵の両方を収めた近接ローアングルの連続ショットで捉える。
着地と同時に別の敵が襲いかかる。

敵の拳が顔のすぐ横を通過する瞬間だけ短いスローモーション。
鋭い瞳のクローズアップから爆発的な速度で反撃。
八極拳を思わせる全身を使った力強い打撃とアクロバティックな連続攻防。
衝撃波、コンクリートの破片、粉塵、水しぶきがネオン光を受けて飛散する。

【12〜15秒】
最後の敵が突進する。
主人公が一瞬静止し、低重心の構えから鋭い眼差しで敵を見据える。
大胆なタメから爆発的に踏み込み、全身の力を込めた強烈な掌打。
画面全体を覆う白黒のインパクトフレーム。
円形の衝撃波と大量の水しぶきが炸裂し、敵が吹き飛ぶ。

静寂が戻り、水滴と粉塵が舞う。
カメラが主人公の腰上から顔へ接近。
髪と衣装が静かに落ち着く。
余裕のある小さな笑みを浮かべ、再びカンフーの構えを取る。
紫とマゼンタのネオンを背にした鮮烈な決め構図。

【音楽・音響】
中国武術映画風パーカッション×エレクトロニックロックの疾走感あるインストBGM。
映像に同期した重量感のある格闘効果音。
歌唱、台詞、掛け声、ナレーションなし。

【禁止事項】
敵の瞬間移動や不自然な消失、空振りだけの攻防。
過剰なフレーム補間、3DCG風の動き。
流血、残虐描写。
```

- 한국어 요약: 같은 레퍼런스 고정 헤더 뒤에 【무대·적 캐릭터】【조명】 섹션이 추가되었습니다(네온 골목, 검은 정장 남성 집단). 작화 섹션에 2·3코마 촬영, 고속 동작은 1코마, 임팩트 프레임 같은 애니메이션 기법이 구체적으로 적혀 있습니다. 타임라인은 0–3/3–7/7–12/12–15초 비균등 4구간으로 영춘권 → 벽차기 공중회전차기 → 팔극권 결정타 순서입니다.
- Notable reactions: 작가가 Grok판과 Muse판을 나란히 올려 비교했습니다. 앞선 2丁拳銃(쌍권총) 포스트(335 likes)에서는 "Muse는 화질이 좋고 녹지 않지만 다이내믹함은 Grok이 위"라고 평가했습니다.

---

## Eris_Create_Lab — 2026-12-23 — Japanese

- URL: https://x.com/Eris_Create_Lab/status/2135572273084129686
- Engagement: 253 likes / 38 reposts / 12 replies / ~88K views
- Use case: Christmas card / pop-up book character music video with editable on-screen text fields.
- Inputs used: one character reference image plus the optional appearance field. It adds an editable text block: message, sub-message, signature.
- Duration / aspect ratio: 15 s, 16:9
- Prompt (verbatim):

```
添付画像は主人公のキャラクターデザインの正解資料。
入力画像はキャラクターリファレンスとして解釈する。
顔、髪型、瞳、体格、衣装、装飾、ロゴ、靴、線画、配色を厳密に維持する。
外見・衣装の補足：（任意記入）
開始直後から新規背景の全画面映像。
入力画像の設定画やグリッド線は表示しない。

15秒、16:9。

【文字設定・変更可能】
クリスマスメッセージ：Merry Christmas!
サブメッセージ：Happy Holidays!
署名：（任意記入）

指定された文字を正確に描画する。
華やかな手描きレタリング、金箔装飾、リボンを組み合わせたクリスマスカードらしい文字デザイン。
署名が空欄の場合は表示しない。

【映像コンセプト】
アニメーション制作会社TRIGGERによる、クリスマスカードをモチーフにした華やかなキャラクターMV。
手描きセルアニメーションと飛び出す絵本、ペーパークラフト、キネティックタイポグラフィを融合する。
主人公の動作に反応してカードの装飾や文字が動き、平面的なイラストが立体的な空間へ展開する。

【背景・ライティング】
深紅、エメラルドグリーン、アイボリー、ゴールドを基調としたクリスマスのグラフィック空間。
紙細工のクリスマスツリー、星、雪の結晶、プレゼントボックス、オーナメント、リボン。
上質な紙の質感、金箔、エンボス加工、繊細な切り絵装飾。
暖かな金色の光と柔らかな正面光。
主人公の顔と衣装本来の配色を明瞭に描く。

【カメラワーク・作画】
顔のクローズアップ、バストアップ、腰上のミドルショットを主体とした近接撮影。
近接広角、魚眼レンズ、スナップズーム、ダッチアングル、大胆なパース。
紙の装飾やリボンがカメラの近くを通過する立体的なパララックス。
手描きアニメーション特有のメリハリある動き、豊かな表情、弾むような身体動作。
主人公の動きと背景の変化を音楽に同期させる。

【0〜3秒】
アイボリーと金箔で装飾されたクリスマスカード。
カードの中央に主人公の正面クローズアップ。
最初の1秒は顔全体と頭頂部を画面に収め、両目を開いた表情を明瞭に描く。

主人公がカードの装飾枠に両手をかけ、身体を乗り出す。
イラストだった主人公が生き生きと動き出し、カメラへ微笑む。
装飾枠を左右へ押し広げるとカードが開き、紙細工のクリスマスツリーや星が次々と立ち上がる。
カメラが素早く後退する。

【3〜6秒】
巨大なプレゼントボックスが並ぶカラフルなペーパークラフト空間。
主人公が大きなリボンの端を掴んで勢いよく引く。
プレゼントボックスが開き、星、雪の結晶、色鮮やかな紙吹雪が飛び出す。
主人公が楽しそうに両腕を広げる。
リボンがカメラの目前を横切り、次の場面へ切り替わる。

【6〜9秒】
深紅とゴールドのクリスマスグラフィック空間。
主人公が弾むようなステップと軽快なジャンプを披露する。
足元の紙細工が着地に合わせて立ち上がり、クリスマスツリーやオーナメントへ変化する。
ローアングルから足元、衣装、顔へカメラが素早く移動する。
主人公がカメラに向かって楽しそうに手を振る。

【9〜12秒】
巨大な「Merry Christmas!」の文字が空間に現れる。
主人公が文字の端を両手で押すと、文字が弾むように移動し、華やかなレタリングへ組み上がる。
金色の星、ヒイラギ、リボン、雪の結晶が音楽に合わせて文字の周囲を彩る。
主人公の顔、瞳、指先、衣装、クリスマス装飾を短いカットでリズミカルに映す。

【12〜15秒】
主人公がカメラへ向かって軽く跳躍し、着地と同時に魅力的な決めポーズ。
周囲の紙細工やリボンが一斉に展開し、華やかなクリスマスカードの構図を形成する。
主人公が満面の笑みを浮かべる。

「Merry Christmas!」
「Happy Holidays!」

指定されたメッセージと署名を美しく配置する。
主人公の顔を大きく配置し、文字と装飾が調和した完成度の高いクリスマスカードイラスト。
最後の1秒は構図を維持しながら、雪の結晶と金色の光が静かに舞う。

【音楽・音響】
BPM150。
Christmas Pop × Electro Swing × Electro Pop。
スレイベル、グロッケンシュピール、華やかなブラス、軽快なビートによる祝祭感あふれるインストBGM。
紙やリボンの動きに同期した効果音。
歌唱、台詞、ナレーションなし。

【禁止事項】
キャラクターデザインの変更、主人公の複製。
指定外の文字、字幕、透かし。
3DCG風の質感、過剰なフレーム補間。
```

- 한국어 요약: 레퍼런스 고정 헤더에 더해 【문자 설정·변경 가능】 블록을 둡니다(메인 메시지·서브 메시지·서명 빈칸, 서명이 비면 표시하지 않음). 이 블록 덕분에 화면 텍스트까지 템플릿 변수로 바꿀 수 있습니다. 콘셉트는 TRIGGER풍 팝업북·페이퍼크래프트·키네틱 타이포이고, 5구간은 카드가 열림 → 선물상자 → 점프 → 거대 문자 조립 → 카드 완성 구도 순서입니다.
- Notable reactions: 88K views를 기록했습니다. 작가가 앞선 크리스마스 프롬프트의 "별 버전"이라고 소개했고, 캐릭터에 맞춰 두 버전 중 하나를 골라 쓰라고 안내했습니다.

---

## kurotoppo — 2026-12-26 — Japanese

- URL: https://x.com/kurotoppo/status/2136613044889251908
- Engagement: 11 likes / 0 reposts / 0 replies / 1,306 views
- Use case: anime idol singing and dancing in a photoreal Tokyo Dome encore, with a spoken call-and-response line in Japanese.
- Inputs used: one three-view character sheet, referenced as `@Image1` (the author wrote ＠ in full-width to avoid mentions and says to switch it back to half-width when using it).
- Duration / aspect ratio: 30 s, 16:9
- Prompt (verbatim):

```
『ONE MORE！』東京の巨大ドーム公演のアンコール、最後の30秒。息をのむほど激しく踊りながら日本語で歌うミューズ。途中で一度だけ歌を抜き、生の話し声で客席に呼びかける。観客の返事が次のダンスを始める合図になる！　歌唱とダンスと客席の掛け合いが一体になる、最高に盛り上がるライブMVを作ってください。

＠Image1 は一人のミューズの設定三面図。銀白のボブに青い一筋、金色の瞳、羽根耳、頭に載せた丸眼鏡、白いニットに茶色のブーツ。衣装に加えるのは耳から頬に沿って口の横まで伸びる細い黒いワイヤレスヘッドセットマイク。手持ちマイクは一切なし。両手はずっと自由。精緻な日本の手描きアニメの彼女が、実写のドームの花道でライブをしている。数万人のペンライトがうねり、巨大LEDとムービングライトの光が瞳に映る。

156 BPM前後、誰もが一発で覚えるフックの日本語オリジナル・ダンスポップ。歌声と作詞作曲、振付、カメラ、編集はお任せ。冒頭からラストサビ全開。プロのダンサーも驚く足さばき、左右の腕が別々のリズムを刻んで一瞬で揃うキレ、深く沈んで弾けるように跳ぶ高低差。鮮やかなターンを決めながら突き抜ける生歌。呼びかけの前と後、それぞれに連続8拍以上、歌いながら踊る全身の見せ場を。手を振るだけで終わらせず、自由な両腕と脚が音をどう拾うかで観客を圧倒してほしい。

中盤の一番の見せ場。10秒あたりで演奏がすっと薄くなり、歌声が途切れる。ミューズが息を吸って客席を見渡し、ステージの地声で「とうきょー！　まだ、とべるー？」と元気に問いかける。これはメロディーに乗せない日本語の生のセリフ。問いかけの口の形と表情がよく見える。言い終わると片手を耳に添えて身を乗り出し、口を閉じて本当に返事を待つ。一瞬の間。それから客席の大歓声！ 予想以上の声に目を見開いてニッと笑い、深く膝を折って、ビートの復帰と同時に両腕を高く伸ばして大ジャンプ！ 客席の光も一斉に跳ねる。セリフから反応とジャンプまでは彼女を捉えたひと続きのショットで。そこから歌とさらに激しいダンスへ復帰。数万人を煽る彼女がふとレンズを見つけて、こちら一人にいたずらっぽい視線をくれる。

26秒あたりで華やかに歌い切る。最後の約4秒は終演の余韻。最後の和音が消えて歓声が満ちる中、深々とお辞儀。髪がふわっと揺れて、顔を上げ、胸に手を当てて息を弾ませながら客席を見渡す。いつもの優しいミューズに戻った心からの笑顔と歓声をしっかり留めて終える。
```

- 한국어 요약: 섹션 헤더 없이 서술형 단락 5개로 구성됩니다. ① 콘셉트(돔 앙코르 마지막 30초) ② `@Image1` 캐릭터 외형과 추가 소품(헤드셋 마이크만, 핸드마이크 금지) ③ 음악(156BPM 일본어 오리지널 댄스팝, 작사·작곡·안무는 모델에 위임) ④ 10초 무렵 노래를 멈추고 히라가나 대사로 관객 호응을 유도하는 핵심 장면(한 컷 연속 지정) ⑤ 26초에 노래 종료, 마지막 4초 인사 여운.
- Notable reactions: 반응 수는 적지만, 대사는 히라가나로 쓰고 @Image1 표기 주의 같은 실무 팁을 함께 적은 드문 30초 립싱크·노래 사례입니다.

---

## nayuengin — 2026-12-17 — Japanese

- URL: https://x.com/nayuengin/status/2133398911436075266
- Engagement: 67 likes / 6 reposts / 10 replies / 4,475 views
- Use case: anime fight scene with a named special move, made from a one-line prompt with no reference (a minimal-prompt baseline).
- Inputs used: text only ("なんのリファレンスもなしに")
- Duration / aspect ratio: not stated
- Prompt (verbatim):

```
超絶技巧作画の戦闘シーン。インパクトフレームありの必殺技で名前は「うんKO-波」
```

- 한국어 요약: 한 문장짜리 초단문 프롬프트입니다. "초절기교 작화의 전투 장면 + 임팩트 프레임이 있는 필살기 + 필살기 이름(화면 문자)" 세 요소만 담았습니다. 구조화 템플릿과 비교할 최소 기준선으로 쓸 만합니다.
- Notable reactions: 작성자는 "레퍼런스 없이 이 품질이 나와서 실용 수준"이라고 평가했습니다. 출시 당일 일본 사용자들의 첫 반응 중 하나입니다.

---

## Lonely__MH — 2026-12-17 — Chinese

- URL: https://x.com/Lonely__MH/status/2133468467932381640 (prompt reply), parent https://x.com/Lonely__MH/status/2133468463574528289
- Engagement: prompt reply: 30 likes / 3 reposts / 1 reply / 4,287 views. Parent: 256 likes / 20 reposts / 38 replies / ~137K views.
- Use case: realistic phone-shot beat-sync video on a seaside boardwalk with a 360° phone-spin transition. The parent post's claim is that Muse Video 2 finally keeps the face locked.
- Inputs used: one reference image (face, hair, makeup, outfit)
- Duration / aspect ratio: 10 s, 9:16, 30fps (as written)
- Prompt (verbatim):

```
一张参考图定人：长相、发型、妆容、服装全部照参考图来，不额外添加妆容细节，不换脸、不改脸型。场景：海边木栈道，日落前金色逆光，海面波光、栏杆与远处灯塔虚化成背景。10 秒一镜到底、绝不切镜：0–2s 低角度仰拍，沿栈道边走边摆；2–3s 卡在音乐重拍上甩手机 360° 旋转转场，带强运动模糊且不许推迟——旋转的只是镜头和背景，人物始终是同一个人、同一个身体连续转过去；3–5s 侧面跟拍与低角度仰拍交替；5–10s 转前置自拍，微笑拨头发，最后看向镜头收尾。全程手持轻微晃动、真实手机抓拍感、浅景深；皮肤保留毛孔与自然油光、不磨皮，海风吹动发丝和衣摆。全程画面里有且只有一个人物。卡点音乐，甩镜瞬间卡重拍。9:16、30fps。负面词：复制人、双人、重影、换脸、服装变化、甩镜推迟、手指错乱、硬切、水印、字幕。
```

- 한국어 요약: 한 단락 압축형입니다. ① 참조 이미지 1장으로 인물 고정(메이크업 추가·얼굴 변경 금지) ② 장면(해변 데크, 일몰 역광) ③ "10초 원테이크·절대 컷 금지" 아래 0–2/2–3/3–5/5–10초 동작 지정. 특히 2–3초에 강박에 맞춘 360° 폰 회전 전환을 넣고 "회전하는 건 카메라와 배경뿐, 인물은 같은 몸"이라고 못 박습니다. ④ 실사 질감(모공·유분, 손떨림) ⑤ 9:16·30fps와 네거티브 단어 목록.
- Notable reactions: 부모 글이 137K views를 기록했고, 작성자는 "친구에게 추천해 계정 키우기(起号)에 성공했다"고 후속 글을 올렸습니다. 중국어권에서 "Muse가 얼굴을 못 잡던 문제를 Video 2가 해결했다"는 인식이 퍼진 계기 중 하나입니다.

---

## lwssfxhj — 2026-12-27 — Chinese

- URL: https://x.com/lwssfxhj/status/2137099658618904800
- Engagement: 92 likes / 6 reposts / 13 replies / 10,730 views (115 bookmarks)
- Use case: hyper-realistic phone-selfie video of a woman in a café. The post lists 15 "remove the AI look" detail modules, then gives one full copy-paste prompt.
- Inputs used: text only (no reference image is mentioned in the prompt)
- Duration / aspect ratio: 8 s, 9:16
- Prompt (verbatim, the full copy-paste prompt; the 15 modules before it are omitted; whitespace normalized):

```
生成一段8秒钟的超写实日常自拍视频，9:16竖屏。

一名25岁的年轻女性坐在咖啡厅靠窗的位置，穿着浅灰色针织衫，手持手机进行随意自拍。午后的阳光透过玻璃窗照在她的侧脸上。

0–2秒，她低头看着桌上的咖啡，随后抬眼看向镜头，自然地眨了一次眼。

2–5秒，一阵微风吹动额前的碎发，她稍微停顿了一下，抬手将头发别到耳后。

5–8秒，她看向窗外，似乎听到了什么，随后转头对着镜头露出一个略带羞涩的笑容。

完整保留面部毛孔、细小绒毛、自然唇纹及轻微肤色差异。头发具有真实的物理惯性，呼吸、眼神和面部肌肉自然联动。

模拟普通手机原相机拍摄，轻微手持抖动，真实环境光，保留少量数字噪点。背景有虚化的行人、咖啡杯和随手放置的纸巾。

全程保持人物身份、五官、服装和环境一致，一镜到底，无美颜、无滤镜、无刻意摆拍感。
```

- 한국어 요약: 길이·비율 → 인물·장소·조명 → 0–2/2–5/5–8초 3구간 미세 동작(눈 깜빡임, 머리카락 귀 뒤로 넘기기, 수줍은 미소) → 피부·머리카락 물리 디테일 → 폰 원본 카메라 질감과 생활 소품 배경 → 일관성·원테이크·보정 없음 순서입니다. 본문의 15개 모듈(피부결, 비대칭, 눈, 입술, 미세 표정, 촬영 결함, 네거티브 등)은 이 프롬프트에 덧붙이는 부품으로 쓰라고 제시합니다.
- Notable reactions: 북마크가 115개로 좋아요보다 많습니다. k6qnbd 등이 "15组细节 + 8秒咖啡厅完整词"로 요약해 재공유했습니다.

---

## AJCreatesAI — 2026-12-25 — Chinese (post), English (prompt)

- URL: https://x.com/AJCreatesAI/status/2136380418920534175
- Engagement: 63 likes / 7 reposts / 5 replies / 8,328 views (58 bookmarks)
- Use case: candid "boyfriend filming her in the car on Christmas Eve" realism video. It is an A/B comparison of a short prompt against this detailed prompt.
- Inputs used: two reference images, `@Image1` (full car interior and outfit) and `@Image2` (front-face close-up to lock the face). Native audio on.
- Duration / aspect ratio: 15 s, 9:16, 720p
- Prompt (verbatim, the "B group" prompt; whitespace normalized):

```
An unguarded fifteen seconds of real life, already unfolding as the clip starts. Candid vertical 9:16 handheld low-light night footage casually filmed by her boyfriend from the driver seat of a parked dark-interior luxury car on Christmas Eve. Use @Image1 as the primary reference for the exact car interior, plain dark leather armrest, thin violet door strip, snowy night window with distant Christmas tree, her curled-leg sitting pose in sheer white tights, her deep burgundy white-fur-trimmed cropped cardigan worn slightly open, and her fitted cropped vintage Christmas pine-green velvet camisole subtly showing a hint of her slim waist. Use @Image2 strictly to lock her exact front-facing facial features, natural eye catchlights, faint under-eye mole, delicate silver collarbone necklace, dark emerald stud earring, and dark brown wavy hair with loose cheek strands when she turns toward the lens. Honest handheld low-light texture with visible high-ISO night grain in shadows, slight exposure fluctuations, framing responds a fraction late, real unretouched skin. No poses, no theatrical acting, no studio lighting, no beauty filter.

0-3.5 s: Starting low from the driver side with a soft out-of-focus edge of the steering wheel in the corner, the handheld view glances across her curled sheer white tights and fluffy white-fur cuff on the passenger seat, then drifts slightly unsteadily upward and pulls focus onto her side profile as she rests her chin on her hand, daydreaming out the snowy window completely unaware. 3.5-9.0 s: A faint rustle of fabric and a quiet soft throat-clear comes from off-frame on the driver side. She pauses for one full beat before slowly turning her head toward the lens, revealing her exact front face from @Image2. Her eyes widen slightly in surprise, then realizing he is casually filming her, she presses her lips tightly together trying not to smile, one corner of her mouth curling upward with a playful teasing raised eyebrow, and casually tucks a stray strand of hair behind her ear. 9.0-15.0 s: Leaning smoothly forward close toward the lens—causing brief low-light autofocus hunting and slight automatic exposure brightening on her face—she lets out a tiny soft breathy scoff of playful teasing, then with a mischievous closed-lip smile playfully reaches her right hand wrapped in the fluffy white-fur cuff directly toward the lens to cover and playfully take it. Her palm rapidly fills and blurs across half the frame as the view jolts sharply sideways with muffled hand-tap and fabric rustle, cutting off abruptly mid-motion.

Live sound: quiet enclosed car cabin room tone, faint low hum of the car heater fan, distant muffled passing traffic and light winter drizzle tapping softly on the glass, leather seat creak, soft knit fabric rustle, one quiet off-frame throat-clear, a tiny soft breathy scoff from her, and the sharp muffled thump and rustle as her hand covers the lens at the end. No speech, no dialogue, no laughter, no music, no soundtrack. Natural 1x motion, ordinary night exposure, no slow motion, no titles, no subtitles, no logos, no camera interface, do not freeze frame at the end.
```

- 한국어 요약: 이미지 2장의 역할을 나눕니다(@Image1은 공간·의상, @Image2는 얼굴만 고정). 촬영 결함(고ISO 노이즈, 노출 흔들림, 반 박자 늦는 프레이밍)을 긍정형으로 지정하고, 0–3.5/3.5–9/9–15초 3구간에 감정 형용사 대신 근육 동작(입술 꾹 다물기, 한쪽 입꼬리, 눈썹)을 씁니다. 마지막에 현장음만 있는 사운드 목록과 금지 목록이 붙습니다.
- Notable reactions: 작성자 팁에 따르면 `filmed secretly`라고 쓰면 원본 이미지인데도 copyrighted content로 오탐 거절되었고, `casually filmed by her boyfriend`로 바꾸자 통과했습니다. 모더레이션 관련 실측 사례로 쓸 만합니다.

---

## Lonely__MH — 2026-12-18 — Chinese

- URL: https://x.com/Lonely__MH/status/2133838073695985864
- Engagement: 28 likes / 0 reposts / 0 replies / 3,795 views (a prompt reply to the Dec 18 follow-up "Muse video 2 彻底杀疯了" post)
- Use case: realistic lakeside-at-dusk wind-reaction clip that keeps the reference face and changes the outfit and scene.
- Inputs used: one reference image used as the identity anchor and as the first frame
- Duration / aspect ratio: ~10 s, 9:16, 720×1280, 24fps
- Prompt (verbatim):

```
生成一段约 10 秒的真人写实短片，9:16 竖屏，720×1280，24fps，一镜到底。朋友用 iPhone 后置摄像头近距离手持拍摄的真实抓拍感，轻微自然晃动，浅景深。核心动态一句话定调：黄昏湖边的风，和她被风逗笑的反应。情绪安静、松弛，带一点心动感。
以 @参考图 作为人物身份锚点和视频首帧依据：严格保持参考图中人物的五官、脸型、发型、发色完全不变，脸就用她的脸，只换服装和场景，脸部区域不得重绘。先按参考图定第 0 秒首帧（人物侧坐湖边长椅、看向湖面的状态），验收脸与参考图一致后再动起来。全程不得换脸、不得五官漂移、不得网红化、不得过度磨皮。
与参考图一致：偏圆润柔和的鹅蛋脸，脸颊饱满，下颌线条柔和；淡平眉，圆润杏眼，深棕近黑虹膜、双眼同色；细直鼻，鼻尖有自然的黄昏光反射；玫瑰裸粉唇，闭口浅笑。清淡裸妆，皮肤保留真实毛孔、细微纹理和一点自然油光。深茶棕长直发中分，长度过胸，额前几绺碎发，湖风吹动时细发丝先动、发束随后扬起，几根碎发贴在脸颊上。佩戴小珍珠耳钉。人物身上不要添加参考图没有的痣或其他身份标记。
雾蓝色长袖针织开衫，扣子扣好，只露锁骨肩颈；米白色缎面中长半裙，裙身有自然光泽和褶皱，风吹时裙摆真实起伏。整体干净时髦，不低胸、不露腰。
黄昏的湖边，人物侧坐在木长椅上，画面中近景。单一光源：低角度夕阳从侧面打来，脸颊、发丝边缘、肩头带暖金色轮廓光，发丝透光，睫毛在脸颊投下细影。背景强虚化：湖面波光闪烁、芦苇随风摇、栏杆、长椅旁放着帆布包和水瓶这些生活杂物。构图略不完美，像随手抓拍，色彩真实不海报化，亮部允许轻微过曝。
0–2.5 秒：她侧坐看向湖面，侧脸安静，风轻轻吹动发丝和裙摆，摄影机缓慢靠近，带手持晃动。
2.5–5 秒：一阵风掀起裙摆，她低头用手按住，忍不住闷笑，发丝被吹得糊过脸颊和眼睛，她不整理头发。
5–7.5 秒：她转头看向镜头，闭口浅笑，眼神温柔，碎发还贴在脸上，耳钉随呼吸微晃；短暂失焦后重新咬焦到眼睛。
7.5–10 秒：视线慢慢漂回湖面，笑意未散，夕阳勾出侧脸轮廓，裙摆和芦苇继续随风动，以轻微运动模糊收尾。
次级运动：细发丝先动、厚重发束跟随；裙摆、芦苇、湖面波光全部跟同一个风向。环境在动，人保持安静。
真实手机拍摄质感：对焦呼吸、一次短暂失焦咬焦、动态拖影、曝光轻微泵动、细腻颗粒。眼睛和面部是主要对焦区，近处发丝自然虚化，背景保留可辨认的湖光和芦苇。
淡淡的英文 vocal 背景音乐垫底，无对白、无说话口型。
禁止换脸、五官漂移、脸型改变、虹膜变色、瞳孔异常、双眼视线分叉、网红脸、过度磨皮、塑料皮肤、浓妆、露齿大笑、主动撩头发、刻意摆拍、挥手、说话、重复转头、循环动作、多余肢体、畸形手指、服装变色、衣料透明、头发穿透面部、背景瞬移、静止湖面、过度虚化主体、慢动作、卡通感、CG 感、字幕、水印、黑边。
```

- 한국어 요약: 스펙(10초·9:16·720×1280·24fps·원테이크) 다음에 "핵심 동작 한 줄 정의"가 옵니다. 이어서 참조 이미지를 신원 앵커 겸 첫 프레임으로 지정하고, 얼굴 특징을 텍스트로 한 번 더 적습니다(이중 고정). 의상·조명·배경 소품을 거쳐 2.5초 단위 4구간 동작, 2차 운동(머리카락·치마·갈대가 같은 바람 방향), 폰 질감, 음악, 긴 금지 목록 순서입니다.
- Notable reactions: 반응은 많지 않지만, 위의 Lonely__MH 바닷가 프롬프트를 확장한 "얼굴 고정용 풀 버전"입니다. 같은 계정이 12/24에 라이브방송형 빈칸 템플릿도 공개했습니다(https://x.com/Lonely__MH/status/2135986364223201590, 15 likes). 그 템플릿은 【基础设置】【人物】【场景与镜头】【真实感】【分镜】【声音】【禁止】 구조에 【 】 빈칸을 둔 형태입니다.

---

## songguoxiansen — 2026-12-24 — Chinese

- URL: https://x.com/songguoxiansen/status/2136000990130352456
- Engagement: 9 likes / 2 reposts / 0 replies / 2,079 views (14 bookmarks)
- Use case: Beijing city promo film. Graphic shape-match cuts link landmarks and foods through one repeated arc silhouette, with bilingual Chinese/English titles on screen.
- Inputs used: text only
- Duration / aspect ratio: 20 s, 16:9, 24fps
- Prompt (verbatim; whitespace normalized):

```
制作一支20秒、16:9横屏、24fps的高品质北京城市形象艺术宣传片。

顶级电影级写实摄影，国际旅行纪录片质感，东方美学，极简高级的视觉设计，精确的形状匹配剪辑（Graphic Match Cut），富有节奏感的管弦乐，连续加速的视觉蒙太奇，精致的中英文双语排版。

整支影片围绕一个极具创意的视觉概念展开：

用同一条弧线，串联整座北京。

从万里长城的山脊，到天坛的穹顶，从故宫的琉璃瓦，到北京烤鸭的脆皮，从冰糖葫芦的糖衣，到鸟巢的钢铁结构，让不同年代、不同尺度、不同材质的事物，通过相同的几何轮廓形成令人惊艳的连续视觉体验。

【核心构图规则——最高优先级】

所有镜头采用统一的视觉构图。

主体位于画面下半部分，占据约55%的画面高度，主体最高点始终位于画面水平中心、距离画面顶部约46%的位置。

每一个主体都具有向上隆起的圆弧形、穹顶形、半圆形或者对称山峰形轮廓。

主体中央最高，两侧逐渐下降，形成一条横贯画面的连续弧线。

所有镜头切换时，前一个物体的顶部弧线与后一个物体的顶部弧线尽可能精准重合。

保持相同的视觉中心、相似的轮廓高度和统一的构图比例。

大胆使用超近距离微距摄影，允许物体下半部分被画面裁切，突出顶部的弧度、纹理、材质与细节。

画面上半部分保持简洁，使用天空、纯色背景、自然虚化背景、深色环境，为中英文标题预留清晰的视觉空间。

主要使用固定机位、正面视角、对称构图、轻微摄影机呼吸感。

动态来自主体自身，例如飞鸟掠过、光线流动、水面波纹、蒸汽升腾、树叶摇曳、糖衣反光、灯光亮起、云海翻涌。

【剪辑与转场规则】

使用精准的形状匹配硬切（Shape Match Cut）。

在音乐重音到达的瞬间，前一个物体直接切换成下一个具有相似弧形轮廓的物体。

保持几何轮廓连续，同时让材质、颜色、景别、环境和空间尺度瞬间发生变化。

建筑可以直接切成食物，食物可以直接切成传统文化物件，传统文化物件可以直接切成现代建筑。

通过这种巨大尺度反差产生视觉惊喜。

不要液体融化转场，不要物体缓慢变形，不要粒子爆炸，不要旋转画面，不要白色闪屏，不要镜头穿越，不要夸张的推拉运镜。

整个视频由一系列构图高度统一、具有真实动态的独立摄影镜头组成。

前段舒缓，中段加快，后段连续快速卡点，最后四秒突然放慢，形成强烈的节奏反差。

【文字排版规则】

每个镜头都具有统一的高端杂志式中英文双语题签。

文字位于画面上方中央，始终水平居中对齐。

第一行使用优雅精致的中文宋体，具有明显的横细竖粗笔画，适度增加字间距，字体端庄、清晰、具有东方文化气质。

第二行使用纤细、紧凑、全大写的英文无衬线窄体，字号约为中文的40%。

中文位于画面高度27%左右，英文位于画面高度36%左右。中英文上下排列，保持舒适间距。

深色背景使用象牙白文字，浅色背景使用深墨色文字。

所有标题随镜头切换直接出现，位置固定，清晰稳定，不跳动、不扭曲、不闪烁。

开头与结尾的“北京”使用普通中文标题两倍大小的宋体。

严格按照以下时间轴显示指定的中英文文字，每个镜头只显示该镜头对应的两行文字。

【0.0–1.6秒｜北京】

第一行文字：“北京” 第二行文字：“BEIJING”

电影级长焦航拍摄影，秋日黎明的慕田峪长城。

一座古老的长城敌楼位于画面中央，蜿蜒的城墙沿着山脊向左右两侧延伸，形成优美的对称弧线。

金黄色、橙红色和深绿色的秋季树林覆盖山坡，远方层层叠叠的青黛色山峦沉浸在翻涌云海中。

右上方太阳缓缓升起，金色阳光穿透薄雾，形成清晰的体积光束。

几只飞鸟从远处掠过。

画面壮丽、宁静、充满东方诗意。

开场第一声清亮的管乐响起。

【1.6–3.2秒｜天坛】

第一行文字：“天坛” 第二行文字：“TEMPLE OF HEAVEN”

精准形状匹配硬切。

长城敌楼的最高点切换为天坛祈年殿的金色宝顶。

正面低角度仰拍，祈年殿三层深蓝色琉璃瓦圆形屋檐从中央向左右展开。

金色宝顶位于画面中心，蓝色瓦片、红色立柱、青绿色彩绘具有精致真实的建筑纹理。

背景为干净通透的蓝天。

一群鸽子从左向右飞过，近处鸽子产生自然的运动模糊，阳光从金色宝顶上闪过。

【3.2–4.7秒｜故宫】

第一行文字：“故宫” 第二行文字：“FORBIDDEN CITY”

蓝色琉璃瓦瞬间匹配切换成金黄色琉璃瓦。

正面拍摄故宫太和殿，金色重檐屋顶占据画面下半部分，中央高、两侧舒展，屋檐末端自然上翘。

下方露出部分朱红色立柱与汉白玉台基。

深灰蓝色天空中，细小的雪花缓慢飘落。

冬日阳光照亮金色琉璃瓦，红墙、金瓦与白雪形成鲜明的东方色彩对比。

【4.7–6.1秒｜颐和园】

第一行文字：“颐和园” 第二行文字：“SUMMER PALACE”

故宫屋顶的弧形轮廓切换成颐和园十七孔桥的桥面。

正面对称长焦摄影，中央最大的石桥拱门位于画面正中央，两侧桥孔依次缩小。

金色夕阳从桥孔中穿过，形成著名的金光穿洞景象。

水中的倒影随着细小波纹闪烁，几只水鸟贴着湖面掠过。

石桥的弧线保持与上一镜头一致。

【6.1–7.4秒｜国家大剧院】

第一行文字：“国家大剧院” 第二行文字：“NATIONAL CENTRE FOR THE PERFORMING ARTS”

古代石桥的弧线精准切换成国家大剧院的银色椭球形穹顶。

深蓝色夜空，银色钛金属外壳具有细腻的金属反射。

中央巨大的玻璃幕墙透出温暖的琥珀色灯光，建筑倒映在平静的水面中。

微风吹过，水面泛起细微波纹，橙色灯光随之晃动。

弧形穹顶与上一镜头高度匹配。

【7.4–8.6秒｜铜锅涮肉】

第一行文字：“铜锅涮肉” 第二行文字：“BEIJING HOT POT”

音乐节奏开始明显加快。

巨大的银色建筑穹顶瞬间切成一只传统老北京紫铜火锅。

超近距离美食摄影，圆形铜锅边缘横贯画面下半部分，中央铜烟囱映着温暖炉火。

深褐色背景，铜锅表面具有真实的手工锤纹与金属光泽。

清汤沸腾，热气不断升起，一双木筷从侧面轻轻提起一片薄羊肉。

利用建筑与食物之间巨大的尺度反差制造视觉惊喜。

【8.6–9.8秒｜北京烤鸭】

第一行文字：“北京烤鸭” 第二行文字：“PEKING DUCK”

铜锅顶部的弧线瞬间切换成一只刚刚出炉的北京烤鸭。

极致写实的商业美食微距摄影。

圆润饱满的烤鸭胸脯占据画面下半部分，右侧保留能够辨认的鸭腿轮廓。

枣红色鸭皮酥脆油亮，细小的皮肤纹理与油脂反光清晰可见。

一滴晶莹的鸭油沿着弧形表面缓缓滑落。

深棕色背景，暖金色侧逆光，微微升腾的热气。

【9.8–10.9秒｜冰糖葫芦】

第一行文字：“冰糖葫芦” 第二行文字：“TANGHULU”

枣红色烤鸭瞬间匹配切换成一颗巨大的红色山楂。

一串传统北京冰糖葫芦由下方向上斜入画面，最上方山楂的圆顶与上一镜头鸭皮的弧度精准重合。

透明的琥珀色糖壳包裹着鲜红山楂，糖衣中可以看到细小气泡和晶莹的折射光。

后方两颗红色山楂逐渐虚化。

一道明亮的高光掠过糖壳表面。

背景为深青绿色，红绿色彩形成强烈对比。

【10.9–12.0秒｜胡同】

第一行文字：“胡同” 第二行文字：“HUTONG”

红色山楂的球面瞬间切换为老北京四合院门前悬挂的大红灯笼。

大红灯笼的圆弧顶部与糖葫芦轮廓完全对应。

灯笼表面的红色丝绸纹理、金色装饰和细密骨架真实清晰。

背景中可以辨认出灰色砖墙、古朴朱红木门、铜制门环和老槐树。

微风吹过，灯笼轻轻摇晃，树叶斑驳的光影落在红门上。

充满老北京生活气息。

【12.0–13.0秒｜京剧】

第一行文字：“京剧” 第二行文字：“PEKING OPERA”

红灯笼的圆顶切换成京剧花旦华丽头面上的一排红色绒球。

正面人物特写，红色绒球、蓝色点翠、金色珠花和珍珠流苏沿着头顶形成精致的半圆形装饰轮廓。

画面下半部分露出京剧演员具有东方神韵的眉眼与红白戏妆。

深红色戏台幕布背景。

伴随一声清脆京剧小锣，演员突然抬眼，眼神锐利而富有神采，头饰上的珠串轻轻颤动。

灯光在珠翠之间闪烁。

【13.0–13.9秒｜鸟巢】

第一行文字：“鸟巢” 第二行文字：“BIRD'S NEST”

京剧头面交织的银色金属装饰，瞬间切换成国家体育场鸟巢交错的巨大钢结构。

正面低机位摄影，鸟巢顶部弧形轮廓位于画面中央。

银灰色钢梁纵横交错，建筑内部红色灯光突然亮起。

深蓝色傍晚天空与炽热的红色建筑灯光形成强烈反差。

【13.9–14.7秒｜水立方】

第一行文字：“水立方” 第二行文字：“WATER CUBE”

鸟巢的红色钢结构瞬间切换成水立方冰蓝色的半透明气泡膜结构。

微距建筑摄影，贴近一块向外鼓起的巨大蓝色气泡，保留周围具有辨识度的多边形接缝。

一道蓝色光流迅速扫过弧形表面。

材质晶莹剔透，具有真实的反射与折射。

【14.7–15.4秒｜大兴机场】

第一行文字：“大兴机场” 第二行文字：“DAXING AIRPORT”

冰蓝色气泡的接缝精准切换成北京大兴国际机场航站楼顶部的玻璃天窗。

正对建筑中央轴线的航拍镜头。

金铜色流线型屋顶向左右延伸，中央蓝色玻璃天窗犹如凤凰展开的脊梁。

夕阳沿着巨大的曲面建筑迅速滑过。

音乐与画面达到最密集的高潮。

【15.4–16.0秒｜落日】

此镜头不显示任何文字。

金铜色机场屋顶瞬间切换成一轮巨大的橙红色太阳。

超长焦镜头，太阳的上半圆占据画面下半部分。

深红色天空，几缕云层从太阳表面横向飘过。

太阳上沿与之前所有物体的弧形轮廓保持一致。

管弦乐以一次强劲的齐奏达到最高点，随后突然收住。

【16.0–17.8秒｜这里是】

第一行文字：“这里是” 第二行文字：“THIS IS”

节奏突然放缓。

从景山高处沿着北京中轴线俯瞰故宫。

庄严壮阔的紫禁城建筑群，层层叠叠的金色宫殿屋顶沿中轴线延伸至远方。

落日余晖照亮宫殿，深蓝色天空中漂浮着橙金色晚霞。

薄雾在远方建筑之间缓慢流动。

画面庄重、宁静、震撼。

音乐短暂留白，随后出现一段轻巧清晰的木管乐器回应，制造最后的情绪期待。

【17.8–20.0秒｜北京】

第一行大字：“北京” 第二行文字：“BEIJING”

伴随最后一次饱满有力的交响乐重音，精准切回开场的慕田峪长城。

与第一镜保持完全相同的敌楼、山脊、城墙走向、秋季树林、摄影机位置、焦距与构图。

青黛色山峦、金色晨光、火红秋叶、翻涌云海。

右上方太阳逐渐从云层中露出半轮，远处飞鸟掠过。

画面中央上方出现优雅、醒目、具有东方美学的大型白色宋体“北京”。

英文“BEIJING”位于下方。

文字保持稳定清晰直到最后一帧。

最终画面自然衔接开场，形成适合社交媒体循环播放的视觉闭环。

【背景音乐与声音设计】

全片使用一首连续发展的原创电影管弦乐，约110 BPM，轻快、优雅、灵动、充满生命力，逐渐发展为恢宏而充满力量的交响乐。

音乐具有鲜明的节奏变化和层层递进的情绪。

0–4秒，清亮的高音管乐短音开场，音符之间保留适当空间，营造好奇与期待感。

4–8秒，加入轻快的拨奏弦乐与低音弦乐，建立稳定律动。

8–12秒，弦乐短音变得更加密集，加入明亮铜管，推动连续的物体匹配剪辑。

12–16秒，管弦乐快速堆叠，音符密度显著提升，画面切换越来越快，形成充满活力的音乐高潮。

16秒处，整个乐队突然停止，短暂留出安静空间。

16–17.8秒，使用轻巧的木管乐器进行简短回应。

17.8–20秒，完整交响乐团以饱满、有力量的最终重音回归，自然延展余音。

适度加入自然环境音、鸽子振翅声、铜锅沸腾声、糖壳轻响和京剧小锣声，保持音乐占主导。

全程无人声演唱、无人物对白、无解说旁白。

【最终质量要求】

优先确保每一个镜头的弧形轮廓匹配、主体位置一致、双语标题准确及画面节奏连贯。

电影级摄影，真实光影，真实材质，自然景深，细腻的胶片质感，丰富的色彩层次，高动态范围，清晰锐利的主体细节。

每个镜头都具有真实细微的动态，避免静态图片幻灯片效果。

严格按照时间顺序展示北京的建筑、历史、美食、传统文化及现代城市景观。

禁止随机增加其他城市地标，禁止额外人物对白，禁止无关字幕，禁止水印和商业标志。

避免廉价三维渲染感、卡通感、塑料质感、过度饱和、建筑结构错误、文字乱码、主体位置漂移和不必要的转场特效。

最终呈现一支精致、有趣、高级、富有文化辨识度和视觉记忆点的北京城市宣传片。
```

- 한국어 요약: 수집한 프롬프트 중 가장 긴 초장문입니다. 【핵심 구도 규칙(최우선)】에서 피사체 위치를 화면 비율 %로 고정하고, 【편집·전환 규칙】에서 형태 일치 하드컷과 금지 전환 목록을, 【문자 배치 규칙】에서 중·영 2줄 자막의 서체·위치(27%/36%)를 지정합니다. 본문은 0.6–2.2초 단위 16개 샷 타임라인(만리장성 → 천단 → … → 다싱공항 → 일몰 → 다시 장성으로 루프)이고, 마지막에 구간별 BPM110 관현악 설계와 품질 요구가 붙습니다.
- Notable reactions: 좋아요는 9개뿐이지만 북마크가 14개로 더 많아 "저장용" 성격이 강합니다. 화면 텍스트·형태 매칭 지시를 얼마나 따르는지 시험하는 스트레스 테스트로 쓸 만합니다.

---

## Coverage gaps and leads I did not include

- **Korean**: I found no Korean post with a full Muse Video 2 prompt. These came close but were excluded:
  - hae_pping (https://x.com/hae_pping/status/2131058612651073964, 36 likes) shares a snowboard animation prompt in a thread, but it is dated 2026-12-10, before the Muse Video 2 release, so it is likely Muse Video 1.
  - SATAHGO_NOGO (https://x.com/SATAHGO_NOGO/status/2131952901241385435, 47 likes) is a Korean meta-prompt that tells Muse to reverse-engineer viral videos into Muse Video prompts. It is dated 2026-12-13 (pre-v2) and is not a video prompt itself.
  - ginipigi (https://x.com/ginipigi/status/2135353752232382532, 70 likes) gives realism tips plus 27 GitHub repos, with no full prompt.
  - VibeEverything (https://x.com/VibeEverything/status/2135664406143135836, 313 likes) is a Muse vs Seedance comparison; the prompt was not visible in the search snippet.
- **Spanish / Portuguese**: none found. The only Portuguese hit was fmandarrari (1,177 likes), which is about a Claude Code + Muse UGC skill behind a link, posted 2026-12-13 before v2.
- **Japanese leads not expanded**: Preda2005's 70s spy-film opening (https://x.com/Preda2005/status/2137020896825196619, 41 likes) has its prompt in a reply ("プロンプト全文はこちら👇") that I could not fetch. madxfpv's gift-box reaction video (15 likes) and asahi_ai_x's copy-paste prompts also live in reply chains. Eris_Create_Lab's VTuber-stream prompt (https://x.com/Eris_Create_Lab/status/2137522415064269273, 269 likes) and title-OP prompt (part 2: https://x.com/Eris_Create_Lab/status/2134627648420913410) were seen only partially. Eris's earlier Grok-era "avant-garde fashion MV" prompt (https://x.com/Eris_Create_Lab/status/2131225609489793165, 7,832 likes, 2.5M views) is full text, but it was made for Grok Imagine on 2026-12-11. tetumemo later re-ran it on Muse Video 2 (https://x.com/tetumemo/status/2133925799116059110, 10 likes, 5.9K views).
- **Chinese leads not expanded**: leaf_sanren's Attack-on-Titan prompt (https://x.com/leaf_sanren/status/2133507496279195742, English prompt, truncated in search). Several posts point to GitHub prompt libraries (apimodels/muse-video-prompts, 205 prompts from 68 X creators; museaigen/awesome-muse-prompts). These may be worth scraping separately.

## Queries run

| # | Tool | Query / target | Results |
|---|------|----------------|---------|
| 1 | read | tetumemo/status/2133715027022750130 (lead) | 1 post plus the quoted Eris part 1 |
| 2 | search | `Muse Video 2 プロンプト` | 16 |
| 3 | thread | Eris_Create_Lab/2133349374252200070 | 1 (no chain returned) |
| 4 | thread | Preda2005/2135168943186690195 | 1 (no chain) |
| 5 | thread | madxfpv/2135585325619835082 | 1 (no chain) |
| 6 | search | `Eris_Create_Lab Muse プロンプト 【12〜15秒】` | 16 |
| 7 | search | `Muse Video 2 プロンプト全文` | 30 |
| 8 | search | `Muse Video 2 프롬프트` | 30 (mostly English/Japanese; 2 Korean, no prompts) |
| 9 | search | `Muse Video 2 提示词` | 29 |
| 10 | read | songguoxiansen/2136000990130352456 | 1 |
| 11 | read | lwssfxhj/2137099658618904800 | 1 |
| 12 | read | AJCreatesAI/2136380418920534175 | 1 |
| 13 | search | `뮤즈 비디오 프롬프트 공유` | 15 (Korean, none with a v2 full prompt) |
| 14 | search | `Muse Video 2 prompt completo` | 1 (irrelevant) |
| 15 | search | `뮤즈비디오2 프롬프트 영상` | 14 (none with prompts) |
| 16 | search | `"Muse Video 2" aquí el prompt video` | 16 (all English) |
| 17 | search | `Muse Video 2 prompt vídeo IA gerado` | 17 (1 Portuguese, pre-v2) |
| 18 | search | `Muse Video 2 generado con IA prompt escena` | 18 (all English/Japanese) |
| 19 | search | `Lonely__MH 提示词 一张参考图定人 长相 发型 妆容` | 11 (found 3 Lonely__MH prompt replies) |
| 20 | read | maou0423/2136983877717795148 | 1 plus the quoted Eris yami-kawaii |
| 21 | search | `Eris_Create_Lab メイド喫茶 プロンプト 続き レンズ ウインク 【音楽・音響】` | 12 (found Eris maid part 2) |
| 22 | search | `뮤즈 영상 프롬프트 전문 Muse Video 2 타래` | 13 (none with prompts) |

About 25 tool calls in total, including the tool loads.
