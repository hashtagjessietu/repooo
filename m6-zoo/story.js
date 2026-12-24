// ─────────────────────────────────────────────
// 故事文字都在這裡。zh 是中文，en 是英文。
// 想改台詞，只改引號裡的字就好；兩種語言的句子數量要一樣。
// 用 *星號* 包起來的，是牠自己的聲音：斜體、沒有方括號。其他是旁白。
// ─────────────────────────────────────────────
const STORY = {
  zh: {
    legend: '傳說，人類一到晚上就會發光。',
    hint: '點擊房間裡的物件。',
    belief: '人類化',
    start: '開始', loading: '載入中', again: '換下一隻蛾', sound: '聲音', on: '開', off: '關', volume: '音量', language: '語言', settings: '設定',
    rooms: { bath: '浴室', living: '客廳', bed: '臥室' },

    // 每個物件：first 是第一次碰到時依序出現的句子，again 是之後再點時的句子
    // ── 浴室 ──
    brush: { first: ['*好癢*'], again: ['*人類似乎很重視撓癢。*'] },
    teeth: { first: ['聽說人類露出牙齒，是表示友善。'], again: ['*要當我的朋友嗎。*', '*你好 你好 你好。*'] },
    // ── 客廳 ──
    // 電話再點時：一次直接點頭，一次先歪頭再點頭（動作在 sketch.js 的 phone）
    phone: { first: ['人類會把它貼著頭，然後一直點頭。'], again: ['*這或許是種運動*'] },
    record: {
      first: ['裡面有聲音。牠以為有人被關在裡面。', '牠想把他拉出來。', '*我救了一個人類。*'],
      again: ['又有人掉進去了', '*人類好像很常掉進去。*'],
    },
    // ── 臥室 ──
    clock: {
      first: ['人類一聽到這個聲音，就會開始奔跑。', '沒有人知道要跑去哪裡。'],
      again: ['又來了。', '牠把它放回去，這次放得更輕。'],
    },
    shade: {
      first: ['牠站得很直，等自己亮起來。', '沒有亮。', '牠想，可能是站得還不夠直。'],
      again: ['沒有亮。', '牠假裝只是在整理帽子。'],
    },
    bed: {
      first: ['聽說人類每天要在這裡待八個小時。', '沒有人說要做什麼。', '一小時。', '四小時。', '八小時。', '牠不懂人類為什麼喜歡這個。'],
      again: ['又到了該待在這裡的時間。', '牠這次坐得比較近。', '還是很累。'],
    },

    // 還沒全部碰過就去照鏡子
    mirrorEarly: '裡面那位還不太像人。',
    // 七樣都碰過之後的提示
    ready: '牠想找一個人類，讓對方看看自己。客廳裡有一面鏡子。',
    // 結局
    finale: ['牠終於遇見一個人類。', '對方也很高興見到牠。', '夜深了，牠不好意思先離開。', '（燈亮了，牠剛好眨眼睛。）', '牠等了一整晚，有點失望。'],
    end: '翅膀收得太久，已經打不開了，牠覺得這樣更像人。',
  },

  en: {
    legend: 'Legend has it that humans glow at night.',
    hint: 'Click on the things in the room.',
    belief: 'Humanised',
    start: 'Begin', loading: 'Loading', again: 'Next moth', sound: 'Sound', on: 'On', off: 'Off', volume: 'Volume', language: 'Language', settings: 'Settings',
    rooms: { bath: 'Bath', living: 'Living', bed: 'Bed' },

    // ── Bathroom ──
    brush: { first: ['*Itchy*'], again: ['*Humans seem to take scratching very seriously.*'] },
    teeth: { first: ['They say humans show their teeth to be friendly.'], again: ['*Will you be my friend?*', '*Hello hello hello.*'] },
    // ── Living room ──
    phone: { first: ['Humans hold it to their heads and keep nodding.'], again: ['*Perhaps it is a kind of exercise*'] },
    record: {
      first: ['There is a sound inside. It thought someone was trapped.', 'It tried to pull them out.', '*I saved a human.*'],
      again: ['Someone has fallen in again', '*Humans seem to fall in quite often.*'],
    },
    // ── Bedroom ──
    clock: {
      first: ['When humans hear this sound, they start running.', 'No one knows where to.'],
      again: ['Here it goes again.', 'It put it back, more gently this time.'],
    },
    shade: {
      first: ['It stood up very straight and waited to light up.', 'Nothing.', 'Perhaps it was not standing straight enough.'],
      again: ['Nothing.', 'It pretended to be adjusting its hat.'],
    },
    bed: {
      first: ['They say humans must spend eight hours here every day.', 'No one said doing what.', 'One hour.', 'Four hours.', 'Eight hours.', 'It could not see why humans like this.'],
      again: ['Time to be here again.', 'This time it sat a little closer.', 'Still tiring.'],
    },

    mirrorEarly: 'The one in there does not look very human yet.',
    ready: 'It wants to find a human, and be seen. There is a mirror in the living room.',
    finale: ['At last, it met a human.', 'The human was pleased to meet it, too.', 'It grew late, and it was too polite to leave first.', '(The light came on, just as it blinked.)', 'It waited all night. It was a little disappointed.'],
    end: 'Its wings were folded for too long and no longer open. It feels this makes it more human.',
  },
};

