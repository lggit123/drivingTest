/**
 * 日本道路標識・道路標示（46種）SVG図鑑データ
 * MLIT（国土交通省）公式デザインに準拠したベクター図版
 */

export const SIGN_GROUPS = [
  { id: 'regulatory', ja: '規制標識', zh: '规制标志（禁止・限制）' },
  { id: 'instruction', ja: '指示標識', zh: '指示标志（允许・引导）' },
  { id: 'warning', ja: '警戒標識', zh: '警戒标志（注意危险）' },
  { id: 'marking', ja: '道路標示', zh: '路面标线（地面标识）' }
];

const C = {
  red: '#D62828',
  blue: '#0B5394',
  yellow: '#F5B800',
  ink: '#1A1F24',
  asphalt: '#374151',
  white: '#FFFFFF'
};

export const SIGNS = [
  // ==================== 規制標識 (Regulatory) ====================
  {
    id: 'stop',
    group: 'regulatory',
    ja: '一時停止',
    zh: '一时停止（必须完全停稳）',
    descJa: '停止線の直前（停止線がない場合は交差点の直前）で一時停止し、安全を確認しなければなりません。',
    descZh: '必须在停止线前（无停止线时在路口前）完全停稳车辆，确认左右安全后方可通行。减速慢行不算一时停止！',
    tipZh: '日本标志为倒三角形红底白字「止まれ」（非中国的八角形「停」），外免切替必考！',
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
      <polygon points="8,14 92,14 50,90" fill="${C.red}" stroke="${C.white}" stroke-width="3" stroke-linejoin="round"/>
      <polygon points="14,18 86,18 50,83" fill="none" stroke="${C.white}" stroke-width="2.5" stroke-linejoin="round"/>
      <text x="50" y="38" text-anchor="middle" fill="${C.white}" font-size="14" font-weight="800" font-family="sans-serif">止まれ</text>
      <text x="50" y="54" text-anchor="middle" fill="${C.white}" font-size="9" font-weight="700" font-family="sans-serif" letter-spacing="0.5">STOP</text>
    </svg>`
  },
  {
    id: 'slow',
    group: 'regulatory',
    ja: '徐行',
    zh: '徐行（慢行，随时可停）',
    descJa: '車両は直ちに停止できる速度（おおむね時速10km以下）で進行しなければなりません。',
    descZh: '车辆必须以能够立即刹停的速度（通常时速10km以下，刹车距离约1米以内）缓慢行驶。',
    tipZh: '形状与「一時停止」同为倒三角形，但为白底红框蓝字「徐行」，千万别混淆！',
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
      <polygon points="8,14 92,14 50,90" fill="${C.white}" stroke="${C.red}" stroke-width="7" stroke-linejoin="round"/>
      <text x="50" y="40" text-anchor="middle" fill="${C.blue}" font-size="16" font-weight="800" font-family="sans-serif">徐行</text>
      <text x="50" y="54" text-anchor="middle" fill="${C.blue}" font-size="8" font-weight="700" font-family="sans-serif">SLOW</text>
    </svg>`
  },
  {
    id: 'no_entry',
    group: 'regulatory',
    ja: '車両進入禁止',
    zh: '禁止车辆驶入',
    descJa: '一方通行の出口などに設置され、車両はこの標識の方向から進入できません。',
    descZh: '多设于单行道出口处，禁止所有车辆（含自行车、轻骑）从此方向驶入。',
    tipZh: '注意与「通行止め」（白底红框红斜杠）区分：此处仅禁止从本方向驶入，对向可驶出。',
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="44" fill="${C.red}"/>
      <rect x="18" y="42" width="64" height="16" rx="2" fill="${C.white}"/>
    </svg>`
  },
  {
    id: 'road_closed',
    group: 'regulatory',
    ja: '通行止め',
    zh: '禁止通行（行人车辆均不可）',
    descJa: '歩行者・車両・路面電車を含め、すべての通行が禁止されています。',
    descZh: '包括行人、机动车、轻车辆、路面电车在内，全部禁止通行。',
    tipZh: '红×叉＝连行人都不能进；单红斜杠（車両通行止め）才仅限车辆禁行。',
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="41" fill="${C.white}" stroke="${C.red}" stroke-width="8"/>
      <line x1="23" y1="23" x2="77" y2="77" stroke="${C.red}" stroke-width="8"/>
      <line x1="77" y1="23" x2="23" y2="77" stroke="${C.red}" stroke-width="8"/>
    </svg>`
  },
  {
    id: 'no_vehicles',
    group: 'regulatory',
    ja: '車両通行止め',
    zh: '禁止车辆通行（行人可通）',
    descJa: '自動車・原付・自転車などすべての車両は通行できません（歩行者は通行可）。',
    descZh: '禁止一切车辆（汽车、摩托、自行车）通行，但行人可以通过。',
    tipZh: '白底红圈单斜杠，与「通行止め」（双斜杠×）是高频对比考点！',
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="41" fill="${C.white}" stroke="${C.red}" stroke-width="8"/>
      <line x1="23" y1="23" x2="77" y2="77" stroke="${C.red}" stroke-width="8"/>
    </svg>`
  },
  {
    id: 'no_stopping_parking',
    group: 'regulatory',
    ja: '駐停車禁止',
    zh: '禁止停车及临时停车',
    descJa: '駐車も停車も一切禁止されています（人の乗降のための短時間停止も不可）。',
    descZh: '既禁止长期停车，也禁止短时临时停车（上下客也不允许）。',
    tipZh: '蓝底红框＋红×（两条斜线）＝駐停車禁止；单斜线＝仅駐車禁止。',
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="41" fill="${C.blue}" stroke="${C.red}" stroke-width="8"/>
      <line x1="23" y1="23" x2="77" y2="77" stroke="${C.red}" stroke-width="8"/>
      <line x1="77" y1="23" x2="23" y2="77" stroke="${C.red}" stroke-width="8"/>
    </svg>`
  },
  {
    id: 'no_parking',
    group: 'regulatory',
    ja: '駐車禁止',
    zh: '禁止停车（允许临时停车）',
    descJa: '駐車は禁止ですが、人の乗降や5分以内の荷物の積卸しなどの「停車」はできます。',
    descZh: '禁止长期停车（駐車），但允许上下客或5分钟以内装卸货物等临时停车（停車）。',
    tipZh: '蓝底红框＋单红斜线＝允许停車，仅禁止駐車。',
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="41" fill="${C.blue}" stroke="${C.red}" stroke-width="8"/>
      <line x1="23" y1="23" x2="77" y2="77" stroke="${C.red}" stroke-width="8"/>
    </svg>`
  },
  {
    id: 'speed_limit_40',
    group: 'regulatory',
    ja: '最高速度（40km/h）',
    zh: '最高限速（40km/h）',
    descJa: '標識に示された速度を超えて運転してはなりません。',
    descZh: '行驶速度不得超过标志所示的最高时速（原付摩托仍不得超30km/h）。',
    tipZh: '若最高速度标志为40，但原付法定限速为30，原付仍只能开30km/h！',
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="41" fill="${C.white}" stroke="${C.red}" stroke-width="8"/>
      <text x="50" y="63" text-anchor="middle" fill="${C.blue}" font-size="38" font-weight="800" font-family="sans-serif">40</text>
    </svg>`
  },
  {
    id: 'min_speed_50',
    group: 'regulatory',
    ja: '最低速度（50km/h）',
    zh: '最低限速（50km/h）',
    descJa: '標識の数字の下に横線がある場合は最低速度。これを下回る速度で走行してはなりません。',
    descZh: '数字下方带横线表示最低限速，除拥堵或避险外不得低于该速度行驶。',
    tipZh: '有无数字下方横线是区分最高速度与最低速度的关键！',
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="41" fill="${C.white}" stroke="${C.red}" stroke-width="8"/>
      <text x="50" y="59" text-anchor="middle" fill="${C.blue}" font-size="36" font-weight="800" font-family="sans-serif">50</text>
      <line x1="28" y1="68" x2="72" y2="68" stroke="${C.blue}" stroke-width="5"/>
    </svg>`
  },
  {
    id: 'no_overtaking_cross',
    group: 'regulatory',
    ja: '追越しのための右側部分はみ出し通行禁止',
    zh: '禁止借用对向车道超车',
    descJa: '道路の右側部分にはみ出して追い越すことは禁止です。はみ出さずに追い越すことはできます（補助標識「追越し禁止」がない場合）。',
    descZh: '禁止越过中心线借用右侧（对向）车道超车；但若不越过中心线，在本侧车道内超车是允许的（除非下方挂有「追越し禁止」辅助标志）。',
    tipZh: '外免切替超级陷阱题！单看这个标志并非“完全禁止超车”，仅禁止“越线借道超车”。',
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="41" fill="${C.white}" stroke="${C.red}" stroke-width="8"/>
      <rect x="31" y="42" width="16" height="24" rx="3" fill="${C.blue}"/>
      <path d="M40 72 L40 68 C40 55 66 55 66 40 L66 30" fill="none" stroke="${C.blue}" stroke-width="5" stroke-linecap="round"/>
      <polygon points="66,20 58,33 74,33" fill="${C.blue}"/>
      <line x1="23" y1="23" x2="77" y2="77" stroke="${C.red}" stroke-width="7"/>
    </svg>`
  },
  {
    id: 'no_uturn',
    group: 'regulatory',
    ja: '転回禁止',
    zh: '禁止掉头（U形转弯）',
    descJa: '車両のUターン（転回）が禁止されています。',
    descZh: '禁止车辆进行U形掉头（但未禁止右转，除非另有禁止右转标志）。',
    tipZh: '禁止掉头不等于禁止右转！考题常故意混淆两者。',
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="41" fill="${C.white}" stroke="${C.red}" stroke-width="8"/>
      <path d="M36 70 L36 42 C36 28 64 28 64 42 L64 60" fill="none" stroke="${C.blue}" stroke-width="7" stroke-linecap="round"/>
      <polygon points="64,72 54,57 74,57" fill="${C.blue}"/>
      <line x1="23" y1="23" x2="77" y2="77" stroke="${C.red}" stroke-width="7"/>
    </svg>`
  },
  {
    id: 'no_crossing',
    group: 'regulatory',
    ja: '車両横断禁止',
    zh: '禁止车辆横穿道路（右转入路边设施）',
    descJa: '道路外の施設（駐車場など）へ入るために道路を右折して横断することが禁止されています。左折して入ることは可能です。',
    descZh: '禁止向右横穿对向车道驶入路外场所（如加油站、停车场），但向左驶入路边设施是允许的。',
    tipZh: '重要考点：只禁止右横穿，允许左转进路边设施，且不禁止在前方路口右转！',
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="41" fill="${C.white}" stroke="${C.red}" stroke-width="8"/>
      <path d="M22 54 L28 40 C30 37 33 36 40 36 L58 36 C63 36 66 39 69 44 L76 47 C79 48 80 50 80 54 L80 60 L22 60 Z" fill="${C.blue}"/>
      <path d="M33 48 L37 40 L48 40 L48 48 Z M52 48 L52 40 L61 40 L65 48 Z" fill="${C.white}"/>
      <circle cx="34" cy="61" r="6" fill="${C.blue}" stroke="${C.white}" stroke-width="2"/>
      <circle cx="66" cy="61" r="6" fill="${C.blue}" stroke="${C.white}" stroke-width="2"/>
      <line x1="23" y1="23" x2="77" y2="77" stroke="${C.red}" stroke-width="7"/>
    </svg>`
  },
  {
    id: 'one_way',
    group: 'regulatory',
    ja: '一方通行',
    zh: '单行道',
    descJa: '矢印の方向にのみ通行できます（逆走禁止）。',
    descZh: '车辆只能按箭头所指方向单向通行，禁止逆行。',
    tipZh: '蓝底白箭头长方形为「一方通行」；注意与蓝底圆形「指定方向外進行禁止」区分！',
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
      <rect x="20" y="10" width="60" height="80" rx="5" fill="${C.blue}" stroke="${C.white}" stroke-width="3"/>
      <polygon points="50,22 32,44 43,44 43,76 57,76 57,44 68,44" fill="${C.white}"/>
    </svg>`
  },
  {
    id: 'designated_dir',
    group: 'regulatory',
    ja: '指定方向外進行禁止',
    zh: '禁止向指定方向以外通行',
    descJa: '交差点で矢印で示された方向（例：直進・左折）以外へ進むことはできません。',
    descZh: '在交叉路口只能沿白色箭头指示的方向行驶（图示仅可直行或左转，禁止右转）。',
    tipZh: '蓝底圆牌＋白箭头＝强制只走箭头方向（注意与蓝底方牌单行道区分）。',
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="44" fill="${C.blue}"/>
      <path d="M56 78 L56 32" stroke="${C.white}" stroke-width="9" stroke-linecap="round"/>
      <polygon points="56,16 44,34 68,34" fill="${C.white}"/>
      <path d="M56 54 L30 54" stroke="${C.white}" stroke-width="9" stroke-linecap="round"/>
      <polygon points="16,54 33,43 33,65" fill="${C.white}"/>
    </svg>`
  },
  {
    id: 'sound_horn',
    group: 'regulatory',
    ja: '警笛鳴らせ',
    zh: '鸣喇叭（必须鸣笛）',
    descJa: '見通しのきかない曲がり角や頂上付近などで、必ず警音器を鳴らさなければなりません。',
    descZh: '在视线不良的急弯、坡顶等设此标志处，必须鸣响喇叭以警示对向来车。',
    tipZh: '平时禁止随意鸣笛，但见到此蓝底白喇叭标志时「必须」鸣笛！',
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="44" fill="${C.blue}"/>
      <path d="M24 54 L46 47 L66 35 L66 67 L46 55 L24 54 Z" fill="${C.white}"/>
      <rect x="21" y="50" width="9" height="8" rx="3" fill="${C.white}"/>
      <path d="M72 42 C77 47 77 55 72 60" fill="none" stroke="${C.white}" stroke-width="4" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: 'pedestrian_only',
    group: 'regulatory',
    ja: '歩行者専用',
    zh: '行人专用道',
    descJa: '歩行者のみ通行でき、自転車を含む車両は通行できません。',
    descZh: '仅限行人通行，包括自行车在内的所有车辆均禁止通行。',
    tipZh: '若标志里同时画有「自行车＋行人」，则为自行车与行人共用道。',
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="44" fill="${C.blue}"/>
      <circle cx="44" cy="28" r="6" fill="${C.white}"/>
      <path d="M44 36 L44 56 L36 74 M44 56 L52 74 M34 46 L54 44" stroke="${C.white}" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <circle cx="62" cy="40" r="4.5" fill="${C.white}"/>
      <path d="M62 46 L62 60 L57 74 M62 60 L67 74 M54 50 L68 52" stroke="${C.white}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    </svg>`
  },
  {
    id: 'bicycle_pedestrian',
    group: 'regulatory',
    ja: '自転車及び歩行者専用',
    zh: '自行车与行人专用道',
    descJa: '普通自転車と歩行者のみ通行できます（自転車は歩行者優先で徐行）。',
    descZh: '仅限普通自行车和行人通行，汽车与摩托车禁入；自行车须礼让行人并缓行。',
    tipZh: '允许「普通自転車」骑上人行道的标志之一，但仍须遵守步行者优先。',
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="44" fill="${C.blue}"/>
      <circle cx="38" cy="36" r="8" fill="none" stroke="${C.white}" stroke-width="3.5"/>
      <circle cx="62" cy="36" r="8" fill="none" stroke="${C.white}" stroke-width="3.5"/>
      <path d="M38 36 L48 25 L57 25 M48 25 L50 36 L62 36" stroke="${C.white}" stroke-width="3" fill="none"/>
      <circle cx="45" cy="55" r="4.5" fill="${C.white}"/>
      <path d="M45 61 L45 73 L40 83 M45 73 L50 83 M38 66 L52 65" stroke="${C.white}" stroke-width="4" stroke-linecap="round" fill="none"/>
      <circle cx="60" cy="61" r="3.5" fill="${C.white}"/>
      <path d="M60 66 L60 75 L56 83 M60 75 L64 83" stroke="${C.white}" stroke-width="3.5" stroke-linecap="round" fill="none"/>
    </svg>`
  },
  {
    id: 'no_pedestrians',
    group: 'regulatory',
    ja: '歩行者通行止め',
    zh: '禁止行人通行',
    descJa: '歩行者の通行が禁止されています（自動車専用道路の入口など）。',
    descZh: '禁止行人通行（常见于汽车专用道入口、隧道或高架引道）。',
    tipZh: '白底红圈红斜杠＋行人图案＝禁止行人通行。',
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="41" fill="${C.white}" stroke="${C.red}" stroke-width="8"/>
      <circle cx="50" cy="31" r="6" fill="${C.blue}"/>
      <path d="M50 39 L50 56 L41 73 M50 56 L59 73 M39 48 L61 46" stroke="${C.blue}" stroke-width="5.5" stroke-linecap="round" fill="none"/>
      <line x1="23" y1="23" x2="77" y2="77" stroke="${C.red}" stroke-width="7"/>
    </svg>`
  },
  {
    id: 'motor_vehicles_only',
    group: 'regulatory',
    ja: '自動車専用',
    zh: '汽车专用道（高速/高架）',
    descJa: '高速自動車国道や自動車専用道路を示し、125cc以下の普通自動二輪車・原付（50cc以下）・小型特殊・自転車・歩行者は通行できません。',
    descZh: '仅限排气量超过125cc的普通/大型汽车及摩托车通行；原付(50cc以下)、小型特殊车、自行车、行人禁入。',
    tipZh: '蓝底方牌画白色小汽车正面＝自動車専用。',
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
      <rect x="12" y="12" width="76" height="76" rx="8" fill="${C.blue}"/>
      <path d="M28 52 L34 33 C36 29 40 28 50 28 C60 28 64 29 66 33 L72 52 Z" fill="${C.white}"/>
      <rect x="24" y="49" width="52" height="20" rx="4" fill="${C.white}"/>
      <rect x="33" y="34" width="34" height="13" rx="2" fill="${C.blue}"/>
      <circle cx="34" cy="59" r="4" fill="${C.blue}"/>
      <circle cx="66" cy="59" r="4" fill="${C.blue}"/>
      <rect x="28" y="68" width="10" height="8" rx="2" fill="${C.white}"/>
      <rect x="62" y="68" width="10" height="8" rx="2" fill="${C.white}"/>
    </svg>`
  },
  {
    id: 'no_motor_vehicles_except_moped',
    group: 'regulatory',
    ja: '二輪の自動車以外の自動車通行止め',
    zh: '禁止两轮以外的汽车通行',
    descJa: '四輪の自動車は通行できませんが、二輪の自動車・原付・自転車は通行できます。',
    descZh: '禁止四轮汽车通行，但两轮摩托车、原付和自行车可以通行。',
    tipZh: '注意标志名称！圆圈里只有一辆小汽车＝禁止四轮车，摩托车仍可通行。',
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="41" fill="${C.white}" stroke="${C.red}" stroke-width="8"/>
      <path d="M31 53 L36 39 L64 39 L69 53 Z" fill="${C.blue}"/>
      <rect x="28" y="51" width="44" height="15" rx="3" fill="${C.blue}"/>
      <rect x="37" y="42" width="26" height="8" fill="${C.white}"/>
      <rect x="32" y="66" width="8" height="6" fill="${C.blue}"/>
      <rect x="60" y="66" width="8" height="6" fill="${C.blue}"/>
      <line x1="23" y1="23" x2="77" y2="77" stroke="${C.red}" stroke-width="7"/>
    </svg>`
  },
  {
    id: 'bus_priority_lane',
    group: 'regulatory',
    ja: '専用通行帯（バス専用）',
    zh: '专用车道（公交车专用）',
    descJa: '指定された時間内は、路線バス等以外の普通車は原則通行できません（左折直前や緊急車避譲時を除く）。',
    descZh: '在规定时段内，除公交车、小型特殊车、原付、轻车辆外，普通车原则上禁止驶入（左转或避让紧急车辆等例外情况除外）。',
    tipZh: '注意区分「専用通行帯」（原则不能走）与「優先通行帯」（普通车可走，但公交车接近时须立即让出）。',
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
      <rect x="12" y="12" width="76" height="76" rx="8" fill="${C.blue}"/>
      <rect x="26" y="22" width="48" height="36" rx="5" fill="${C.white}"/>
      <rect x="31" y="27" width="38" height="16" rx="2" fill="${C.blue}"/>
      <circle cx="35" cy="50" r="3" fill="${C.blue}"/>
      <circle cx="65" cy="50" r="3" fill="${C.blue}"/>
      <text x="50" y="77" text-anchor="middle" fill="${C.white}" font-size="15" font-weight="800" font-family="sans-serif">専用</text>
    </svg>`
  },
  {
    id: 'roundabout',
    group: 'regulatory',
    ja: '環状交差点における右回り通行',
    zh: '环形交叉路口（顺时针通行）',
    descJa: '環状交差点（ラウンドアバウト）では徐行して進入し、必ず右回り（時計回り）に通行します。環道内の車が優先です。',
    descZh: '进入环岛必须徐行，且一律顺时针（右回）绕行；环岛内正在行驶的车辆优先，驶离环岛时必须打左转向灯。',
    tipZh: '中国靠右行驶是逆时针绕环岛，日本靠左行驶是「顺时针（右回り）」！出环岛打左灯！',
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="44" fill="${C.blue}"/>
      <path d="M50 22 A28 28 0 0 1 76 42" fill="none" stroke="${C.white}" stroke-width="7" stroke-linecap="round"/>
      <polygon points="81,48 67,44 77,33" fill="${C.white}"/>
      <path d="M74 62 A28 28 0 0 1 40 76" fill="none" stroke="${C.white}" stroke-width="7" stroke-linecap="round"/>
      <polygon points="32,74 44,68 42,82" fill="${C.white}"/>
      <path d="M26 60 A28 28 0 0 1 36 26" fill="none" stroke="${C.white}" stroke-width="7" stroke-linecap="round"/>
      <polygon points="44,21 38,34 30,22" fill="${C.white}"/>
    </svg>`
  },

  // ==================== 指示標識 (Instruction) ====================
  {
    id: 'crosswalk',
    group: 'instruction',
    ja: '横断歩道',
    zh: '人行横道（斑马线）',
    descJa: '横断歩道があることを示します。横断しようとする歩行者がいるときは必ず一時停止しなければなりません。',
    descZh: '指示前方设有斑马线。只要有行人正在或准备横穿马路，必须在线前完全停车礼让。',
    tipZh: '蓝底五边形内白三角＋行人过斑马线＝指示标识「横断歩道」。',
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
      <polygon points="50,10 88,36 88,88 12,88 12,36" fill="${C.blue}"/>
      <polygon points="50,20 80,78 20,78" fill="${C.white}"/>
      <circle cx="50" cy="40" r="5" fill="${C.blue}"/>
      <path d="M50 46 L50 60 L43 72 M50 60 L57 72 M42 53 L58 51" stroke="${C.blue}" stroke-width="4.5" stroke-linecap="round" fill="none"/>
      <line x1="28" y1="74" x2="72" y2="74" stroke="${C.blue}" stroke-width="3" stroke-dasharray="6,4"/>
    </svg>`
  },
  {
    id: 'priority_road',
    group: 'instruction',
    ja: '優先道路',
    zh: '优先道路',
    descJa: 'この標識のある道路は交差点において優先道路であることを示します。',
    descZh: '表示本道路为优先道路。在交叉路口拥有通行优先权，但遇行人或紧急车辆仍须礼让。',
    tipZh: '蓝底正方形内嵌带白边的蓝色竖菱形（与欧洲黄菱形不同，日本是蓝白菱形！）。',
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
      <rect x="12" y="12" width="76" height="76" rx="6" fill="${C.blue}"/>
      <polygon points="50,20 76,50 50,80 24,50" fill="${C.white}"/>
      <polygon points="50,31 66,50 50,69 34,50" fill="${C.blue}"/>
    </svg>`
  },
  {
    id: 'safety_zone',
    group: 'instruction',
    ja: '安全地帯',
    zh: '安全岛（电车站台等）',
    descJa: '路面電車の乗降客などのための安全地帯。歩行者がいるときは側方を通過する際に徐行しなければなりません。',
    descZh: '供路面电车乘客等避险的安全岛。严禁驶入安全岛；若岛上有行人，从旁经过必须徐行！',
    tipZh: '安全岛内永远禁止进入；岛上有人＝旁边经过须徐行；岛上无人＝可不徐行但须注意安全。',
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
      <rect x="12" y="12" width="76" height="76" rx="6" fill="${C.blue}"/>
      <polygon points="24,70 40,30 60,30 76,70" fill="none" stroke="${C.white}" stroke-width="6" stroke-linejoin="round"/>
      <text x="50" y="61" text-anchor="middle" fill="${C.white}" font-size="14" font-weight="800" font-family="sans-serif">安全</text>
    </svg>`
  },
  {
    id: 'parking_allowed',
    group: 'instruction',
    ja: '駐車可',
    zh: '允许停车',
    descJa: 'この標識のある場所では駐車することができます（法定の駐停車禁止場所を除く）。',
    descZh: '表示该路段允许停车（若附有时间限制等辅助标志，须按指定条件停车）。',
    tipZh: '蓝底白「P」＝駐車可；若只允许临时停车则是蓝底白字「停車可」。',
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
      <rect x="12" y="12" width="76" height="76" rx="8" fill="${C.blue}"/>
      <text x="50" y="70" text-anchor="middle" fill="${C.white}" font-size="56" font-weight="800" font-family="sans-serif">P</text>
    </svg>`
  },
  {
    id: 'stopping_allowed',
    group: 'instruction',
    ja: '停車可',
    zh: '允许临时停车',
    descJa: '停車（人の乗降や5分以内の荷物の積卸しなど）ができる場所を示します。',
    descZh: '表示此处允许临时停车（上下客或5分钟内装卸货），但并非允许长期駐車。',
    tipZh: '蓝底圆圈白字「停車可」或方牌，注意不能当作长期停车场。',
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
      <rect x="12" y="12" width="76" height="76" rx="8" fill="${C.blue}"/>
      <circle cx="50" cy="50" r="30" fill="none" stroke="${C.white}" stroke-width="5"/>
      <text x="50" y="56" text-anchor="middle" fill="${C.white}" font-size="17" font-weight="800" font-family="sans-serif">停車可</text>
    </svg>`
  },
  {
    id: 'stop_line_sign',
    group: 'instruction',
    ja: '停止線',
    zh: '停止线位置指示',
    descJa: '信号や一時停止で停止すべき停止線の位置を道路脇の標識で示しています（雪道などで路面が見えない時も有効）。',
    descZh: '通过路侧指示牌标明停止线的位置（在积雪覆盖地面标线时尤为重要）。',
    tipZh: '即使地面停止线被积雪盖住，见到此牌也必须在标志所在位置停稳！',
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
      <rect x="12" y="24" width="76" height="52" rx="6" fill="${C.blue}"/>
      <text x="50" y="50" text-anchor="middle" fill="${C.white}" font-size="18" font-weight="800" font-family="sans-serif">停止線</text>
      <rect x="24" y="58" width="52" height="7" rx="2" fill="${C.white}"/>
    </svg>`
  },

  // ==================== 警戒標識 (Warning) ====================
  {
    id: 'warn_railway',
    group: 'warning',
    ja: '踏切あり',
    zh: '前方有铁路道口',
    descJa: '前方に踏切があることを示します。踏切直前で必ず一時停止し、窓を開けるなどして目と耳で安全確認をします。',
    descZh: '提示前方有铁路道口。即使栏杆抬起、无警报声，也必须在道口前完全停稳，用眼看、用耳听确认安全（有绿色信号灯除外）。',
    tipZh: '中日交规重大差异！日本过铁路道口原则上「必须一时停止」，绝不可直接开过去！',
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
      <polygon points="50,6 94,50 50,94 6,50" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/>
      <rect x="34" y="34" width="32" height="28" rx="4" fill="${C.ink}"/>
      <rect x="39" y="39" width="22" height="10" rx="1" fill="${C.yellow}"/>
      <circle cx="42" cy="56" r="2.5" fill="${C.yellow}"/>
      <circle cx="58" cy="56" r="2.5" fill="${C.yellow}"/>
      <line x1="36" y1="68" x2="64" y2="68" stroke="${C.ink}" stroke-width="4"/>
      <line x1="41" y1="62" x2="36" y2="74" stroke="${C.ink}" stroke-width="3.5"/>
      <line x1="59" y1="62" x2="64" y2="74" stroke="${C.ink}" stroke-width="3.5"/>
    </svg>`
  },
  {
    id: 'warn_school',
    group: 'warning',
    ja: '学校、幼稚園、保育所等あり',
    zh: '前方有学校、幼儿园等',
    descJa: '前方に学校や幼稚園があり、子どもが飛び出すおそれがあるため十分注意して走行します。',
    descZh: '提示前方有学校或幼儿园，儿童可能突然冲出马路，应减速并高度注意周围动态。',
    tipZh: '注意：见到此警戒标志并不自动意味着“必须一时停止”，而是注意减速防儿童冲出。',
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
      <polygon points="50,6 94,50 50,94 6,50" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/>
      <circle cx="43" cy="37" r="4.5" fill="${C.ink}"/>
      <path d="M43 43 L43 56 L38 68 M43 56 L48 68 M36 48 L51 48" stroke="${C.ink}" stroke-width="4" stroke-linecap="round" fill="none"/>
      <circle cx="58" cy="41" r="4" fill="${C.ink}"/>
      <path d="M58 46 L58 58 L54 68 M58 58 L62 68 M51 50 L64 52" stroke="${C.ink}" stroke-width="3.5" stroke-linecap="round" fill="none"/>
    </svg>`
  },
  {
    id: 'warn_signal',
    group: 'warning',
    ja: '信号機あり',
    zh: '前方有交通信号灯',
    descJa: '見通しの悪い場所などの前方に信号機があることを予告しています。',
    descZh: '预告前方存在交通信号灯（多设于视线不佳处、弯道后或高速出口附近）。',
    tipZh: '日本信号灯常为横排或竖排，警戒标志内为红黄绿三色竖排。',
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
      <polygon points="50,6 94,50 50,94 6,50" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/>
      <rect x="41" y="25" width="18" height="50" rx="5" fill="${C.ink}"/>
      <circle cx="50" cy="35" r="5" fill="#E11D48"/>
      <circle cx="50" cy="50" r="5" fill="#FACC15"/>
      <circle cx="50" cy="65" r="5" fill="#10B981"/>
    </svg>`
  },
  {
    id: 'warn_slippery',
    group: 'warning',
    ja: 'すべりやすい',
    zh: '路面易滑',
    descJa: '雨・雪・凍結などで路面が滑りやすくなっているため、急ハンドル・急ブレーキを避けます。',
    descZh: '提示前方路面湿滑或易结冰，应提前减速，避免急刹车、急打方向盘。',
    tipZh: '黄菱形内小车后带S形轮胎滑痕。',
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
      <polygon points="50,6 94,50 50,94 6,50" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M37 44 L41 34 L59 34 L63 44 Z" fill="${C.ink}"/>
      <rect x="34" y="42" width="32" height="10" rx="2" fill="${C.ink}"/>
      <path d="M40 55 C35 61 46 66 39 74" fill="none" stroke="${C.ink}" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M60 55 C55 61 66 66 59 74" fill="none" stroke="${C.ink}" stroke-width="3.5" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: 'warn_narrow',
    group: 'warning',
    ja: '幅員減少',
    zh: '道路变窄',
    descJa: '前方の道路の幅が狭くなることを示します。対向車や側方の歩行者に注意します。',
    descZh: '提示前方道路宽度收窄，注意提前减速并留意对向车辆与路侧行人。',
    tipZh: '两侧均向内收窄为「幅員減少」；若只有一侧车道线终止汇入则为「車線数減少」。',
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
      <polygon points="50,6 94,50 50,94 6,50" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M35 72 L35 54 L43 44 L43 28" fill="none" stroke="${C.ink}" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M65 72 L65 54 L57 44 L57 28" fill="none" stroke="${C.ink}" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`
  },
  {
    id: 'warn_two_way',
    group: 'warning',
    ja: '二方向交通',
    zh: '双向交通（注意对向来车）',
    descJa: '一方通行の区間が終わり、前方が対面通行になることを示します。左側通行を徹底します。',
    descZh: '提示单行道结束，前方变为双向对向行驶路段，须严格靠左行驶。',
    tipZh: '日本靠左行驶：左侧箭头向上（前进方向）、右侧箭头向下（对向来车）＝双向通行。',
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
      <polygon points="50,6 94,50 50,94 6,50" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M40 70 L40 34" stroke="${C.ink}" stroke-width="5.5" stroke-linecap="round"/>
      <polygon points="40,25 32,37 48,37" fill="${C.ink}"/>
      <path d="M60 30 L60 66" stroke="${C.ink}" stroke-width="5.5" stroke-linecap="round"/>
      <polygon points="60,75 52,63 68,63" fill="${C.ink}"/>
    </svg>`
  },
  {
    id: 'warn_merge',
    group: 'warning',
    ja: '合流交通あり',
    zh: '前方有汇入车流',
    descJa: '前方に他の道路からの合流があることを示します（高速道路の加速車線付近など）。',
    descZh: '提示前方有支路车流汇入主路，注意观察合流车辆并适时礼让。',
    tipZh: '主路车辆原则上优先，但看到合流标志应提前留出安全间距。',
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
      <polygon points="50,6 94,50 50,94 6,50" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M44 74 L44 33" stroke="${C.ink}" stroke-width="6.5" stroke-linecap="round"/>
      <polygon points="44,23 35,36 53,36" fill="${C.ink}"/>
      <path d="M64 68 L47 47" stroke="${C.ink}" stroke-width="5.5" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: 'warn_curve',
    group: 'warning',
    ja: '右（または左）背向屈曲あり',
    zh: '连续急弯（S弯）',
    descJa: '前方に連続した急カーブがあることを示します。カーブの手前で十分に速度を落とします。',
    descZh: '提示前方有连续急弯，必须在进入弯道前充分减速，切勿在弯中急踩刹车。',
    tipZh: '弯道内禁止超车，且视线不良的弯道处属于法定徐行场所！',
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
      <polygon points="50,6 94,50 50,94 6,50" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M42 74 L42 59 L58 45 L58 34" fill="none" stroke="${C.ink}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      <polygon points="58,24 49,37 67,37" fill="${C.ink}"/>
    </svg>`
  },
  {
    id: 'warn_crossroad',
    group: 'warning',
    ja: '十字形道路交差点あり',
    zh: '前方有十字路口',
    descJa: '前方に十字交差点があることを示します。見通しの悪い交差点では徐行して安全確認を行います。',
    descZh: '提示前方有十字交叉路口，若视线不良须徐行并注意左右来车（同宽道路左方优先）。',
    tipZh: '记住日本无信号灯且同宽路口是「左方優先（左侧来车优先）」！',
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
      <polygon points="50,6 94,50 50,94 6,50" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/>
      <line x1="50" y1="26" x2="50" y2="74" stroke="${C.ink}" stroke-width="9" stroke-linecap="round"/>
      <line x1="26" y1="50" x2="74" y2="50" stroke="${C.ink}" stroke-width="9" stroke-linecap="round"/>
    </svg>`
  },
  {
    id: 'warn_steep_down',
    group: 'warning',
    ja: '急な下り勾配あり（10%）',
    zh: '前方急下坡（10%）',
    descJa: '急な下り坂ではエンジンブレーキを活用し、フットブレーキの使いすぎ（フェード・ベーパーロック現象）を防ぎます。',
    descZh: '长陡下坡应善用发动机制动（降挡），避免频繁长踩脚刹导致刹车热衰退或气阻失效。',
    tipZh: '10%表示水平前进100米高度下降10米；陡下坡也是法定「徐行」场所之一！',
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
      <polygon points="50,6 94,50 50,94 6,50" fill="${C.yellow}" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/>
      <polygon points="28,68 28,44 72,68" fill="${C.ink}"/>
      <text x="56" y="47" text-anchor="middle" fill="${C.ink}" font-size="14" font-weight="800" font-family="sans-serif">10%</text>
    </svg>`
  },

  // ==================== 道路標示 (Road Markings) ====================
  {
    id: 'mark_yellow_center',
    group: 'marking',
    ja: '追越しのための右側部分はみ出し通行禁止（黄色の実線）',
    zh: '黄色实线中心线（禁止借对向道超车）',
    descJa: '黄色の実線の中央線は、追越しのために右側部分へはみ出すことを禁止しています（故障車回避や右折等は除く）。',
    descZh: '黄色实线表示禁止为了超车而越过中心线借用对向车道；但避让故障车/施工或正常右转时可谨慎越线。',
    tipZh: '高频考点：白实线(幅6m以上)与黄实线均禁止越线超车；白虚线允许越线超车。',
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
      <rect x="10" y="10" width="80" height="80" rx="8" fill="${C.asphalt}"/>
      <line x1="20" y1="14" x2="20" y2="86" stroke="${C.white}" stroke-width="3"/>
      <line x1="80" y1="14" x2="80" y2="86" stroke="${C.white}" stroke-width="3"/>
      <line x1="50" y1="14" x2="50" y2="86" stroke="#F59E0B" stroke-width="6"/>
    </svg>`
  },
  {
    id: 'mark_yellow_lane',
    group: 'marking',
    ja: '進路変更禁止（黄色の車両通行帯境界線）',
    zh: '同向黄色实线（禁止变道）',
    descJa: '交差点手前などに引かれた黄色の実線は、追越しや進路変更のために線をまたいで車線変更することを禁止しています。',
    descZh: '设于路口前等处的同向黄色实线，禁止跨线变更车道（避让紧急车辆或路面障碍等不得已情况除外）。',
    tipZh: '若一侧为白虚线、一侧为黄实线：只能从白虚线一侧向黄实线一侧变道，反之禁止！',
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
      <rect x="10" y="10" width="80" height="80" rx="8" fill="${C.asphalt}"/>
      <line x1="22" y1="14" x2="22" y2="86" stroke="${C.white}" stroke-width="3"/>
      <line x1="50" y1="14" x2="50" y2="86" stroke="#F59E0B" stroke-width="5"/>
      <line x1="78" y1="14" x2="78" y2="86" stroke="${C.white}" stroke-width="3"/>
      <polygon points="36,30 30,44 42,44" fill="${C.white}"/>
      <rect x="34" y="44" width="4" height="22" fill="${C.white}"/>
      <polygon points="64,30 58,44 70,44" fill="${C.white}"/>
      <rect x="62" y="44" width="4" height="22" fill="${C.white}"/>
    </svg>`
  },
  {
    id: 'mark_diamond',
    group: 'marking',
    ja: '横断歩道又は自転車横断帯あり（ダイヤマーク◇）',
    zh: '菱形标线（前方有人行横道）',
    descJa: 'このひし形（◇）の標示は、前方に横断歩道または自転車横断帯があることを予告しています（通常30m・50m手前）。',
    descZh: '路面白色菱形◇预告前方（通常50米和30米处）有人行横道或自行车横道，应做好减速停车礼让准备！',
    tipZh: '外免切替极高频题！看到路面◇就立刻准备在前方斑马线让行！',
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
      <rect x="10" y="10" width="80" height="80" rx="8" fill="${C.asphalt}"/>
      <line x1="20" y1="14" x2="20" y2="86" stroke="${C.white}" stroke-width="3"/>
      <line x1="80" y1="14" x2="80" y2="86" stroke="${C.white}" stroke-width="3"/>
      <polygon points="50,20 68,50 50,80 32,50" fill="none" stroke="${C.white}" stroke-width="5.5"/>
    </svg>`
  },
  {
    id: 'mark_roadside_pedestrian',
    group: 'marking',
    ja: '歩行者用路側帯（白の二本実線）',
    zh: '行人专用路侧带（白色双实线）',
    descJa: '白の実線2本の路側帯は歩行者専用です。自転車を含む軽車両も通行できず、車の駐停車のための進入も一切禁止です。',
    descZh: '两条白色实线构成的路侧带为行人专用，轻车辆（含自行车）不可通行，机动车驻停车也绝不能压入其中。',
    tipZh: '路侧带三种线型必考：①单白实线＝宽＞0.75m可进入驻停（须留0.75m给行人）；②白实+白虚＝駐停車禁止路側帯（禁止进入驻停车，自行车可通行）；③双白实线＝歩行者用路側帯（连自行车也禁行，禁止进入驻停车）！',
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
      <rect x="10" y="10" width="80" height="80" rx="8" fill="${C.asphalt}"/>
      <line x1="60" y1="14" x2="60" y2="86" stroke="${C.white}" stroke-width="4.5"/>
      <line x1="70" y1="14" x2="70" y2="86" stroke="${C.white}" stroke-width="4.5"/>
      <text x="35" y="54" text-anchor="middle" fill="#D1D5DB" font-size="11" font-weight="700" font-family="sans-serif">車道</text>
    </svg>`
  },
  {
    id: 'mark_roadside_nopark',
    group: 'marking',
    ja: '駐停車禁止路側帯（白実線＋白破線）',
    zh: '禁停路侧带（白实线＋白虚线）',
    descJa: '車道側に白の実線、外側に破線が引かれた「駐停車禁止路側帯」。車は路側帯内に入って駐車・停車することはできません（車道左端に沿う形）。',
    descZh: '车行道侧为白实线、外侧为白虚线构成「駐停車禁止路側帯」，车辆不得进入路侧带内停车或临时停车（自行车可通行）。',
    tipZh: '记住口诀：「双实线」连自行车都不能走；「实+虚」自行车可走，但汽车不能进去驻停车！',
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
      <rect x="10" y="10" width="80" height="80" rx="8" fill="${C.asphalt}"/>
      <line x1="60" y1="14" x2="60" y2="86" stroke="${C.white}" stroke-width="4.5"/>
      <line x1="71" y1="14" x2="71" y2="86" stroke="${C.white}" stroke-width="4.5" stroke-dasharray="10,7"/>
      <text x="35" y="54" text-anchor="middle" fill="#D1D5DB" font-size="11" font-weight="700" font-family="sans-serif">車道</text>
    </svg>`
  },
  {
    id: 'mark_zebra_guide',
    group: 'marking',
    ja: '導流帯（ゼブラゾーン）',
    zh: '导流带（白色斜纹斑马区）',
    descJa: '車両の安全かつ円滑な走行を誘導するための区域です。みだりに進入しないようにします（立ち入り禁止部分とは異なる）。',
    descZh: '用于引导车辆安全顺畅分流的区域（无外框实线），原则上应避免驶入；但法律上并非绝对禁入（外侧有白实线＋黄线围起的才是「立入り禁止部分」）。',
    tipZh: '高频区分题：白色斜纹无黄框＝「導流帯」（尽量不进，无直接罚则）；白框黄斜纹＝「立入り禁止部分」（严禁进入）！',
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
      <rect x="10" y="10" width="80" height="80" rx="8" fill="${C.asphalt}"/>
      <polygon points="34,82 50,18 66,82" fill="none" stroke="${C.white}" stroke-width="2" stroke-dasharray="4,3"/>
      <line x1="44" y1="36" x2="56" y2="36" stroke="${C.white}" stroke-width="4"/>
      <line x1="41" y1="50" x2="59" y2="50" stroke="${C.white}" stroke-width="4"/>
      <line x1="38" y1="64" x2="62" y2="64" stroke="${C.white}" stroke-width="4"/>
      <line x1="35" y1="78" x2="65" y2="78" stroke="${C.white}" stroke-width="4"/>
    </svg>`
  },
  {
    id: 'mark_no_enter_zone',
    group: 'marking',
    ja: '立入り禁止部分（白実線枠＋黄色斜線）',
    zh: '禁止进入区域（白框＋黄斜线）',
    descJa: '安全島や渋滞防止のために設けられた区域で、車両は中に入って通行してはなりません。',
    descZh: '白色实线边框内画有黄色斜线，表示车辆严禁驶入该区域。',
    tipZh: '看到「黄色斜线＋实线边框」＝严禁驶入！注意与白色导流带（ゼブラゾーン）对比。',
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
      <rect x="10" y="10" width="80" height="80" rx="8" fill="${C.asphalt}"/>
      <rect x="30" y="18" width="40" height="64" fill="none" stroke="${C.white}" stroke-width="4"/>
      <line x1="32" y1="30" x2="44" y2="18" stroke="#F59E0B" stroke-width="4.5"/>
      <line x1="32" y1="48" x2="62" y2="18" stroke="#F59E0B" stroke-width="4.5"/>
      <line x1="32" y1="66" x2="68" y2="30" stroke="#F59E0B" stroke-width="4.5"/>
      <line x1="36" y1="80" x2="68" y2="48" stroke="#F59E0B" stroke-width="4.5"/>
      <line x1="54" y1="80" x2="68" y2="66" stroke="#F59E0B" stroke-width="4.5"/>
    </svg>`
  },
  {
    id: 'mark_stop_zone',
    group: 'marking',
    ja: '停止禁止部分（白実線枠＋白斜線）',
    zh: '禁止停止区域（消防站/路口前白网格）',
    descJa: '警察署や消防署の出入口前などに設けられます。前方の状況によりこの区域内で停止するおそれがあるときは、入ってはいけません。',
    descZh: '设于消防署、警署出入口等处。若前方拥堵可能导致车辆停在该区域内，则不得驶入；畅通时可正常驶过。',
    tipZh: '不是“不能开过去”，而是“可能停在里面时不得驶入”！',
    svg: `<svg viewBox="0 0 100 100" aria-hidden="true">
      <rect x="10" y="10" width="80" height="80" rx="8" fill="${C.asphalt}"/>
      <rect x="22" y="26" width="56" height="48" fill="none" stroke="${C.white}" stroke-width="4"/>
      <line x1="22" y1="42" x2="38" y2="26" stroke="${C.white}" stroke-width="3.5"/>
      <line x1="22" y1="60" x2="56" y2="26" stroke="${C.white}" stroke-width="3.5"/>
      <line x1="26" y1="74" x2="74" y2="26" stroke="${C.white}" stroke-width="3.5"/>
      <line x1="44" y1="74" x2="78" y2="40" stroke="${C.white}" stroke-width="3.5"/>
      <line x1="62" y1="74" x2="78" y2="58" stroke="${C.white}" stroke-width="3.5"/>
    </svg>`
  }
];

export const SIGN_MAP = Object.fromEntries(SIGNS.map(s => [s.id, s]));
