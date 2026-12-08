// คลังศัพท์ TGAT1 — แต่ละบรรทัด: คำ|ชนิดคำ|คำแปล|ที่มา|กลุ่มคำเหมือน
// ที่มา: e = 📕 รุ่นพี่จำจากห้องสอบ TGAT ENG 66/67 · m = 📘 หลายสถาบันตรงกัน/เจอในข้อสอบแนว · s = 📗 รายการศัพท์มาตรฐาน B1–B2
// กลุ่มคำเหมือน: คำในกลุ่มเดียวกันจะไม่ถูกใช้เป็นตัวลวงของกันและกัน (กันข้อกำกวม) — ดูที่มาใน ศัพท์/แหล่งข้อมูล.md
globalThis.VOCAB_CATS = [
{ id: 'health', name: 'สุขภาพ โรค ยา', icon: '🩺', data: `
allergy|n.|โรคภูมิแพ้|e|
alleviate|v.|บรรเทา|e|ease
alleviation|n.|การบรรเทา|m|ease
aggravate|v.|ทำให้แย่ลง|e|
asthma|n.|โรคหอบหืด|m|
bandage|n.|ผ้าพันแผล|e|
bronchitis|n.|โรคหลอดลมอักเสบ|m|
cardiovascular|adj.|เกี่ยวกับหัวใจและหลอดเลือด|m|
chronic|adj.|เรื้อรัง|e|
diabetes|n.|โรคเบาหวาน|e|
diagnosis|n.|การวินิจฉัยโรค|e|
drowsiness|n.|อาการง่วงซึม|m|tired
hypertension|n.|ความดันโลหิตสูง|m|
hypotension|n.|ความดันโลหิตต่ำ|m|
immune system|n.|ระบบภูมิคุ้มกัน|m|immune
immunity|n.|ภูมิต้านทานโรค|s|immune
nausea|n.|อาการคลื่นไส้|m|
symptom|n.|อาการ (ของโรค)|e|
transplant|v.|ปลูกถ่าย (อวัยวะ)|m|
pregnancy|n.|การตั้งครรภ์|e|
mortality|n.|อัตราการตาย|e|
intake|n.|ปริมาณที่รับเข้าร่างกาย|e|
relieve|v.|ทำให้โล่ง, บรรเทา|e|ease
soothe|v.|ปลอบประโลม, ทำให้สงบ|e|ease
undergo|v.|เข้ารับ (การรักษา), ผ่าน (ประสบการณ์)|e|
detect|v.|ตรวจพบ|e|
excessive|adj.|มากเกินไป|e|
gloves|n.|ถุงมือ|e|
infection|n.|การติดเชื้อ|m|
epidemic|n.|โรคระบาด|m|outbreak
outbreak|n.|การระบาด (ของโรค)|s|outbreak
contagious|adj.|ติดต่อได้ (โรค)|s|
vaccine|n.|วัคซีน|m|
treatment|n.|การรักษา|m|cure
cure|v.|รักษาให้หาย|m|cure
remedy|n.|วิธีแก้, ยารักษา|s|cure
therapy|n.|การบำบัด|m|cure
prevention|n.|การป้องกัน|m|
recovery|n.|การฟื้นตัว|m|recover
recover from|phr.v.|หายจาก (อาการป่วย)|m|recover
side effect|n.|ผลข้างเคียง|m|
mental health|n.|สุขภาพจิต|m|
prescription|n.|ใบสั่งยา|e|
pharmacy|n.|ร้านขายยา|m|
additive|n.|สารเติมแต่งในอาหาร|m|
consumption|n.|การบริโภค|e|
dietary supplement|n.|อาหารเสริม|m|
hygiene|n.|สุขอนามัย|m|
malnutrition|n.|ภาวะทุพโภชนาการ|m|
nutrition|n.|โภชนาการ|m|
nutritious|adj.|มีคุณค่าทางอาหาร|m|
preservative|n.|สารกันบูด|m|
regulate|v.|ควบคุม (ระดับ/กฎเกณฑ์)|e|control
stimulate|v.|กระตุ้น|m|
inflammation|n.|การอักเสบ|m|
fatigue|n.|ความเหนื่อยล้า|m|tired
deprivation|n.|การขาด (สิ่งจำเป็น)|m|
insufficient|adj.|ไม่เพียงพอ|m|
obesity|n.|โรคอ้วน|m|
injury|n.|การบาดเจ็บ|m|
patient|n.|ผู้ป่วย|m|
be allergic to|phr.|แพ้ (สิ่งใดสิ่งหนึ่ง)|m|
make an appointment|phr.|นัดหมาย|m|
sprain|n.|ข้อเคล็ด|m|
dehydration|n.|ภาวะขาดน้ำ|s|
respiratory|adj.|เกี่ยวกับระบบทางเดินหายใจ|m|
surgery|n.|การผ่าตัด|s|
`},
{ id: 'emotion', name: 'อารมณ์ นิสัยคน', icon: '😶', data: `
anxious|adj.|วิตกกังวล|e|worry
concerned|adj.|เป็นห่วง|m|worry
nervous|adj.|ประหม่า|m|worry
enthusiastic|adj.|กระตือรือร้น|e|eager
passionate|adj.|หลงใหล, มีใจรัก|m|eager
greedy|adj.|โลภ|e|
vicious|adj.|โหดร้าย, ดุร้าย|e|
abusive|adj.|ชอบด่าทอ, ทารุณ|e|
energetic|adj.|กระฉับกระเฉง|e|
reliable|adj.|น่าเชื่อถือ, ไว้ใจได้|e|
patience|n.|ความอดทน|e|
sincerity|n.|ความจริงใจ|e|
dedication|n.|ความทุ่มเท|e|
frustrated|adj.|หงุดหงิดเพราะทำไม่สำเร็จ|m|
relieved|adj.|โล่งใจ|m|
disappointed|adj.|ผิดหวัง|m|sad
depressed|adj.|ซึมเศร้า|m|sad
downhearted|adj.|ท้อแท้|m|sad
confident|adj.|มั่นใจ|m|confident
assertive|adj.|กล้าแสดงออก|m|confident
embarrassed|adj.|อับอาย, เขิน|m|
exhausted|adj.|เหนื่อยล้ามาก|m|tired
grateful|adj.|ซาบซึ้ง, รู้สึกขอบคุณ|m|thanks
reluctant|adj.|ไม่เต็มใจ|m|
bossy|adj.|ชอบสั่ง|m|
stingy|adj.|ขี้เหนียว|m|
thrifty|adj.|ประหยัด, มัธยัสถ์|m|save
stubborn|adj.|ดื้อรั้น|m|
moody|adj.|อารมณ์แปรปรวน|m|
jealous|adj.|อิจฉา, หึง|m|
selfish|adj.|เห็นแก่ตัว|m|
impulsive|adj.|หุนหันพลันแล่น|m|
insecure|adj.|ขาดความมั่นใจในตัวเอง|m|
narrow-minded|adj.|ใจแคบ|m|
gossipy|adj.|ชอบนินทา|m|
secretive|adj.|ชอบปิดบัง|m|
pompous|adj.|หยิ่ง, วางมาด|m|proud
arrogant|adj.|หยิ่ง, อวดดี|m|proud
humble|adj.|ถ่อมตัว|s|
generous|adj.|ใจกว้าง, มีน้ำใจ|m|
honest|adj.|ซื่อสัตย์|m|
considerate|adj.|เกรงใจ, คำนึงถึงผู้อื่น|s|
optimistic|adj.|มองโลกในแง่ดี|s|
pessimistic|adj.|มองโลกในแง่ร้าย|s|
sympathetic|adj.|เห็นอกเห็นใจ|s|
annoying|adj.|น่ารำคาญ|m|
infuriate|v.|ทำให้โกรธจัด|m|anger
exasperate|v.|ทำให้หัวเสีย|m|anger
furious|adj.|โกรธจัด|m|anger
overwhelmed|adj.|รับมือไม่ไหว, ท่วมท้น|m|
curious|adj.|อยากรู้อยากเห็น|m|
ambitious|adj.|ทะเยอทะยาน|s|
cautious|adj.|ระมัดระวัง|s|
diligent|adj.|ขยัน|s|
indifferent|adj.|ไม่สนใจ, เฉยเมย|s|
resentful|adj.|ขุ่นเคือง|s|
`},
{ id: 'work', name: 'เรียน งาน อีเมล', icon: '💼', data: `
registration|n.|การลงทะเบียน|e|
enclosed|adj.|ที่แนบมาด้วย|e|attach
attach|v.|แนบ|m|attach
extracurricular|adj.|นอกหลักสูตร|e|
supervise|v.|กำกับดูแล (การทำงาน)|e|control
supervisor|n.|หัวหน้างาน|m|
achievement|n.|ความสำเร็จ, ผลงาน|e|
demonstrate|v.|แสดงให้เห็น, สาธิต|e|show
restructure|v.|ปรับโครงสร้าง|e|
relocate|v.|ย้ายที่ตั้ง|e|
permission|n.|การอนุญาต|e|
complaint|n.|การร้องเรียน|e|
reputation|n.|ชื่อเสียง|e|
dedicate|v.|อุทิศ, ทุ่มเท|e|
remind|v.|เตือนให้นึกถึง|e|
reminder|n.|สิ่งเตือนความจำ|m|
appreciate|v.|ซาบซึ้ง, เห็นคุณค่า|e|thanks
assignment|n.|งานที่ได้รับมอบหมาย|m|
deadline|n.|กำหนดส่ง|m|
requirement|n.|ข้อกำหนด|m|req
qualification|n.|คุณสมบัติ, วุฒิ|m|req
opportunity|n.|โอกาส|m|
responsibility|n.|ความรับผิดชอบ|m|
participate|v.|มีส่วนร่วม|m|
evaluate|v.|ประเมินผล|m|assess
accomplish|v.|ทำสำเร็จ|m|
extension|n.|การขยายเวลา|m|
enroll in|phr.v.|ลงทะเบียนเรียน|m|
scholarship|n.|ทุนการศึกษา|m|
hand in|phr.v.|ส่ง (งาน)|m|
apply for|phr.v.|สมัคร (งาน/ทุน)|m|
postpone|v.|เลื่อนออกไป|m|delay
reschedule|v.|เลื่อนนัด, จัดตารางใหม่|m|delay
colleague|n.|เพื่อนร่วมงาน|m|
available|adj.|ว่าง, มีให้ใช้|m|
inquire|v.|สอบถาม|m|
inquiry|n.|การสอบถาม|m|
contract|n.|สัญญา (ทางกฎหมาย)|m|
contractor|n.|ผู้รับเหมา|m|
reach out|phr.v.|ติดต่อไป (เพื่อขอ/ให้ความช่วยเหลือ)|m|
subject|n.|หัวเรื่อง (อีเมล), วิชา|m|
internship|n.|การฝึกงาน|m|
applicant|n.|ผู้สมัคร|m|
resume|n.|ประวัติย่อ (เรซูเม่)|m|
proficiency|n.|ความชำนาญ|m|
curriculum|n.|หลักสูตร|s|
tuition|n.|ค่าเล่าเรียน|s|
semester|n.|ภาคเรียน|m|
undergraduate|n.|นักศึกษาปริญญาตรี|m|
graduate|v.|สำเร็จการศึกษา|m|
attend|v.|เข้าร่วม|m|
employee|n.|ลูกจ้าง, พนักงาน|m|
employer|n.|นายจ้าง|m|
promote|v.|เลื่อนตำแหน่ง, ส่งเสริม|m|promote
resign|v.|ลาออก|s|
workload|n.|ปริมาณงาน|s|
confidential|adj.|เป็นความลับ|m|
`},
{ id: 'travel', name: 'ท่องเที่ยว บริการ', icon: '✈️', data: `
departure|n.|การออกเดินทาง|e|
direction|n.|ทิศทาง|e|
navigate|v.|นำทาง, หาเส้นทาง|e|
accommodation|n.|ที่พัก|m|
itinerary|n.|กำหนดการเดินทาง|m|
breathtaking|adj.|สวยงามน่าทึ่ง|m|beautiful
scenic|adj.|มีทิวทัศน์สวยงาม|m|beautiful
exquisite|adj.|ประณีตงดงาม|m|beautiful
costly|adj.|ราคาแพง|m|expensive
surcharge|n.|ค่าธรรมเนียมเพิ่ม|m|
reserve|v.|จอง, สำรอง|m|book
make a reservation|phr.|ทำการจอง|m|book
unauthorized|adj.|ไม่ได้รับอนุญาต|m|
embark on|phr.v.|เริ่มต้น (การเดินทาง/โครงการ)|m|
retailer|n.|ผู้ค้าปลีก|m|seller
out of stock|phr.|สินค้าหมด|m|
refund|n.|การคืนเงิน|m|
receipt|n.|ใบเสร็จ|m|
complimentary|adj.|ฟรี (ให้เปล่า)|m|
split the bill|phr.|หารค่าอาหาร|m|
be delayed|phr.|ล่าช้า|m|
boarding pass|n.|บัตรขึ้นเครื่อง|m|
fare|n.|ค่าโดยสาร|m|
commute|v.|เดินทางไปกลับที่ทำงาน/โรงเรียน|m|
check out|phr.v.|เช็กเอาต์ออกจากโรงแรม|m|
luggage|n.|กระเป๋าเดินทาง|m|
destination|n.|จุดหมายปลายทาง|s|
souvenir|n.|ของที่ระลึก|m|
vacancy|n.|ห้องว่าง, ตำแหน่งว่าง|m|
amenities|n.|สิ่งอำนวยความสะดวก|s|
cancellation|n.|การยกเลิก|m|cancel
round-trip|adj.|ไปกลับ|m|
layover|n.|การแวะพักต่อเครื่อง|s|
customs|n.|ด่านศุลกากร|s|
excursion|n.|ทัศนศึกษา, ทริปสั้นๆ|s|
landmark|n.|สถานที่สำคัญ|s|
accessible|adj.|เข้าถึงได้|m|
discount|n.|ส่วนลด|m|
warranty|n.|การรับประกันสินค้า|s|
voucher|n.|บัตรกำนัล|s|
`},
{ id: 'phrasal', name: 'Phrasal verb สำนวน', icon: '🧩', data: `
look for|phr.v.|มองหา|e|search
look up|phr.v.|ค้นหา (คำศัพท์/ข้อมูล)|s|search
look after|phr.v.|ดูแล (คน/สัตว์)|e|
look up to|phr.v.|เคารพนับถือ, ยกย่อง|e|respect
look forward to|phr.v.|ตั้งตารอ|e|
look into|phr.v.|ตรวจสอบ, สืบสวน|s|
be over the moon|idiom|ดีใจมาก|e|
give someone a lift|idiom|ให้ติดรถไปด้วย|e|
do someone a favor|idiom|ช่วยเหลือตามที่ขอ|e|
break down|phr.v.|(เครื่อง) เสีย, ร้องไห้โฮ|m|
call for|phr.v.|เรียกร้อง, ต้องการ|m|need
call off|phr.v.|ยกเลิก|s|cancel
come across|phr.v.|พบโดยบังเอิญ|m|
come up with|phr.v.|คิด (ไอเดีย) ขึ้นมา|s|
get along with|phr.v.|เข้ากันได้ดีกับ|m|
get over|phr.v.|หายจาก, ทำใจได้|s|recover
give up|phr.v.|ยอมแพ้, เลิก|m|
give away|phr.v.|แจกฟรี|m|
go on|phr.v.|ดำเนินต่อไป|m|
go along with|phr.v.|เห็นด้วย, คล้อยตาม|m|agree
put on|phr.v.|สวมใส่|m|
put off|phr.v.|เลื่อนออกไป, ผัดผ่อน|m|delay
put aside|phr.v.|เก็บ (เงิน/เวลา) ไว้|m|
put up with|phr.v.|ทนได้|s|tolerate
take after|phr.v.|หน้าตา/นิสัยเหมือน (พ่อแม่)|m|
take place|phr.v.|เกิดขึ้น, จัดขึ้น|m|happen
take up|phr.v.|เริ่มทำ (งานอดิเรก)|s|
take off|phr.v.|(เครื่องบิน) ขึ้น, ถอด|s|
turn down|phr.v.|ปฏิเสธ (ข้อเสนอ)|s|
turn off|phr.v.|ปิด (เครื่องใช้ไฟฟ้า)|m|
turn up|phr.v.|ปรากฏตัว, เพิ่มเสียง|s|
run out of|phr.v.|หมด (ของใช้)|s|
figure out|phr.v.|คิดออก, หาทางออก|s|
set up|phr.v.|ก่อตั้ง, ติดตั้ง|s|found
point out|phr.v.|ชี้ให้เห็น|s|show
bring up|phr.v.|เลี้ยงดู, ยกเรื่องขึ้นมาพูด|s|raise
cut down on|phr.v.|ลด (การบริโภค)|s|reduce
deal with|phr.v.|จัดการกับ|s|
catch up with|phr.v.|ตามให้ทัน|s|
a piece of cake|idiom|ง่ายมาก|s|
break the ice|idiom|ทำลายความเงียบ/ความเขิน|s|
under the weather|idiom|รู้สึกไม่สบาย|s|
once in a blue moon|idiom|นานๆ ครั้ง|m|
red-handed|idiom|คาหนังคาเขา|m|
a blessing in disguise|idiom|เรื่องร้ายที่กลายเป็นดี|m|
underdog|n.|ฝ่ายที่ถูกมองว่าจะแพ้|m|
hit the books|idiom|อ่านหนังสืออย่างหนัก|s|
cost an arm and a leg|idiom|แพงหูฉี่|s|expensive
swamped|adj.|งานล้นมือ|m|
in the same boat|idiom|ตกที่นั่งเดียวกัน|s|
It's up to you.|phr.|แล้วแต่คุณ|m|
I couldn't agree more.|phr.|เห็นด้วยอย่างยิ่ง|m|
`},
{ id: 'connector', name: 'คำเชื่อม', icon: '🔗', data: `
whereas|conj.|ในขณะที่ (ใช้เปรียบเทียบ)|e|
however|adv.|อย่างไรก็ตาม|m|
therefore|adv.|ดังนั้น|m|therefore
thus|adv.|ดังนั้น (ทางการ)|s|therefore
consequently|adv.|ด้วยเหตุนี้|m|therefore
as a result|phr.|ผลก็คือ|s|therefore
moreover|adv.|ยิ่งไปกว่านั้น|m|addition
furthermore|adv.|นอกจากนี้ (ทางการ)|m|addition
besides|adv.|อีกอย่างหนึ่ง|m|addition
in addition to|prep.|นอกเหนือจาก (+ N/V-ing)|m|addition
although|conj.|แม้ว่า (+ ประโยค)|m|
despite|prep.|แม้ว่า (+ N/V-ing)|m|despite
in spite of|prep.|ทั้งๆ ที่ (+ N/V-ing)|m|despite
nevertheless|adv.|ถึงกระนั้น|m|
meanwhile|adv.|ในระหว่างนั้น|m|
otherwise|adv.|มิฉะนั้น|m|
unless|conj.|เว้นแต่, ถ้าไม่|m|
because of|prep.|เพราะ (+ N)|m|because
due to|prep.|เนื่องจาก (+ N)|s|because
as long as|conj.|ตราบใดที่|s|
provided that|conj.|โดยมีเงื่อนไขว่า|s|
instead of|prep.|แทนที่จะ|m|
on the other hand|phr.|ในทางกลับกัน|s|
for instance|phr.|ตัวอย่างเช่น|s|
similarly|adv.|ในทำนองเดียวกัน|m|
so that|conj.|เพื่อที่จะ|s|
whether|conj.|ไม่ว่า...หรือไม่|m|
`},
{ id: 'tradition', name: 'ประเพณี ความเชื่อ ตำนาน', icon: '🏮', data: `
ancestor|n.|บรรพบุรุษ|e|
eternity|n.|ชั่วนิรันดร์|e|
worship|v.|บูชา, สักการะ|e|respect
revere|v.|เคารพบูชา, สักการะ|m|respect
revered|adj.|เป็นที่เคารพนับถือ|e|respect
rivalry|n.|ความเป็นคู่แข่ง|e|rival
rival|n.|คู่แข่ง|m|rival
opponent|n.|ฝ่ายตรงข้าม|m|rival
enemy|n.|ศัตรู|m|rival
vengeance|n.|การแก้แค้น|e|
prosperity|n.|ความเจริญรุ่งเรือง|e|prosper
flourish|v.|เจริญรุ่งเรือง, เติบโตงอกงาม|e|prosper
foreshadow|v.|บอกเป็นนัยล่วงหน้า|e|
unveil|v.|เปิดเผย, เปิดตัว|e|reveal
abolish|v.|ยกเลิก (กฎหมาย/ระบบ)|e|cancel
deity|n.|เทพเจ้า|m|
feud|n.|ความบาดหมางยืดเยื้อ|m|
immortality|n.|ความเป็นอมตะ|m|
retain|v.|รักษาไว้|m|keep
sacred|adj.|ศักดิ์สิทธิ์|m|
sacrifice|n.|การเสียสละ, การบูชายัญ|m|
servant|n.|คนรับใช้|m|
superior to|adj.|เหนือกว่า|m|
superstition|n.|ความเชื่อทางไสยศาสตร์|m|
myth|n.|ตำนาน, ความเชื่อผิดๆ|m|legend
legend|n.|ตำนานเล่าสืบกันมา|m|legend
folktale|n.|นิทานพื้นบ้าน|m|legend
belief|n.|ความเชื่อ|m|
religion|n.|ศาสนา|m|
ritual|n.|พิธีกรรม|s|
ceremony|n.|พิธีการ|s|
heritage|n.|มรดกทางวัฒนธรรม|s|
custom|n.|ประเพณี, ธรรมเนียม|s|
symbolize|v.|เป็นสัญลักษณ์ของ|m|
harvest|n.|การเก็บเกี่ยว|m|
spirit|n.|วิญญาณ, จิตใจ|s|
betray|v.|ทรยศ|s|
curse|n.|คำสาป|s|
monarch|n.|กษัตริย์|s|
`},
{ id: 'environment', name: 'สิ่งแวดล้อม สังคม เทคโนโลยี', icon: '🌏', data: `
sustainable|adj.|ยั่งยืน|m|
reduce|v.|ลด|m|reduce
dwindle|v.|ลดน้อยลงเรื่อยๆ|e|reduce
plunge|v.|ดิ่งลง, ร่วงลงอย่างรวดเร็ว|e|
emerge|v.|ปรากฏขึ้น, เกิดขึ้นใหม่|e|happen
expansion|n.|การขยายตัว|e|
impact on|phr.|ผลกระทบต่อ|m|effect
volunteer|n.|อาสาสมัคร|m|
survey|n.|การสำรวจ|m|
benefit|n.|ประโยชน์|m|
emission|n.|การปล่อย (ก๊าซ/มลพิษ)|m|
renewable|adj.|หมุนเวียนใช้ใหม่ได้|m|
drought|n.|ภัยแล้ง|m|
flood|n.|น้ำท่วม|m|
wildfire|n.|ไฟป่า|m|
heatwave|n.|คลื่นความร้อน|m|
scarcity|n.|ความขาดแคลน|m|
pollution|n.|มลพิษ|m|
pollutant|n.|สารมลพิษ|m|
contaminate|v.|ปนเปื้อน|s|
greenhouse gas|n.|ก๊าซเรือนกระจก|m|
climate change|n.|การเปลี่ยนแปลงสภาพภูมิอากาศ|m|
deforestation|n.|การตัดไม้ทำลายป่า|s|
endangered|adj.|ใกล้สูญพันธุ์|s|
extinct|adj.|สูญพันธุ์แล้ว|s|
habitat|n.|ถิ่นที่อยู่ของสัตว์|m|
ecosystem|n.|ระบบนิเวศ|m|
biodiversity|n.|ความหลากหลายทางชีวภาพ|s|
conservation|n.|การอนุรักษ์|m|
recycle|v.|นำกลับมาใช้ใหม่|m|
reusable|adj.|ใช้ซ้ำได้|m|
single-use|adj.|ใช้ครั้งเดียวทิ้ง|m|
dispose of|phr.v.|กำจัด (ขยะ)|s|
waste|n.|ขยะ, ของเสีย|s|
fossil fuel|n.|เชื้อเพลิงฟอสซิล|m|
carbon footprint|n.|ปริมาณคาร์บอนที่เราปล่อย|m|
livelihood|n.|การเลี้ยงชีพ|m|
displaced|adj.|ต้องพลัดถิ่น|m|
evacuate|v.|อพยพออกจากพื้นที่อันตราย|m|
infrastructure|n.|โครงสร้างพื้นฐาน|m|
artificial intelligence|n.|ปัญญาประดิษฐ์ (AI)|m|
algorithm|n.|อัลกอริทึม (ขั้นตอนการคำนวณ)|m|
privacy|n.|ความเป็นส่วนตัว|m|
data breach|n.|ข้อมูลรั่วไหล|m|
misinformation|n.|ข้อมูลเท็จ|m|
addiction|n.|การเสพติด|m|
innovation|n.|นวัตกรรม|m|
device|n.|อุปกรณ์|m|
urbanization|n.|การขยายตัวของเมือง|s|
poverty|n.|ความยากจน|s|
inequality|n.|ความเหลื่อมล้ำ|s|
discrimination|n.|การเลือกปฏิบัติ|s|
welfare|n.|สวัสดิการ|s|
population|n.|ประชากร|s|
generation|n.|คนรุ่น (เดียวกัน)|m|
crisis|n.|วิกฤต|m|
`},
{ id: 'business', name: 'การเงิน ธุรกิจ', icon: '💰', data: `
allowance|n.|เบี้ยเลี้ยง, ค่าขนม|m|
capital|n.|เงินทุน|m|
deflation|n.|ภาวะเงินฝืด|m|
dividend|n.|เงินปันผล|m|
entrepreneur|n.|ผู้ประกอบการ|m|
expense|n.|ค่าใช้จ่าย|m|
inflation|n.|ภาวะเงินเฟ้อ|m|
liability|n.|หนี้สิน, ภาระทางกฎหมาย|m|debt
debt|n.|หนี้|s|debt
market share|n.|ส่วนแบ่งการตลาด|m|
merger|n.|การควบรวมกิจการ|m|
negotiation|n.|การเจรจาต่อรอง|m|
revenue|n.|รายได้ (ของบริษัท/รัฐ)|m|income
income|n.|รายได้ (ส่วนบุคคล)|m|income
profit|n.|กำไร|m|
loss|n.|การขาดทุน|s|
investment|n.|การลงทุน|m|
budget|n.|งบประมาณ|s|
loan|n.|เงินกู้|s|
interest rate|n.|อัตราดอกเบี้ย|s|
consumer|n.|ผู้บริโภค|m|
supplier|n.|ผู้จัดหาสินค้า|s|
vendor|n.|ผู้ขาย, แม่ค้า|m|seller
retail|n.|การขายปลีก|m|
wholesale|n.|การขายส่ง|s|
bankrupt|adj.|ล้มละลาย|s|
economy|n.|เศรษฐกิจ|s|
recession|n.|ภาวะเศรษฐกิจถดถอย|s|
startup|n.|บริษัทเกิดใหม่|m|
productivity|n.|ประสิทธิภาพการผลิต|m|
competitor|n.|คู่แข่งทางธุรกิจ|s|rival
advertise|v.|โฆษณา|m|
purchase|v.|ซื้อ|m|buy
acquire|v.|ได้มา, ซื้อกิจการ|m|buy
salary|n.|เงินเดือน|m|
savings|n.|เงินออม|m|
financial|adj.|เกี่ยวกับการเงิน|m|
`},
{ id: 'academic', name: 'คำวิชาการ คำทั่วไป', icon: '📚', data: `
crucial|adj.|สำคัญยิ่ง|e|important
significant|adj.|มีนัยสำคัญ, มาก|m|important
essential|adj.|จำเป็นอย่างยิ่ง|m|important
consistent|adj.|สม่ำเสมอ, คงเส้นคงวา|e|
burden|n.|ภาระ|e|
identify|v.|ระบุ|e|
tolerate|v.|ทนได้, อดทนต่อ|e|tolerate
expect|v.|คาดหวัง|e|
scarcely|adv.|แทบจะไม่|e|
approximately|adv.|ประมาณ|e|
excess|n.|ส่วนเกิน|e|
contain|v.|บรรจุ, มีอยู่ภายใน|e|
encourage|v.|สนับสนุน, ให้กำลังใจ|e|support
advocate|v.|สนับสนุนอย่างเปิดเผย|e|support
spot|v.|สังเกตเห็น|e|
disruptive|adj.|ก่อกวน, ทำให้หยุดชะงัก|e|
concern|n.|ความกังวล|e|worry
improve|v.|ปรับปรุง, พัฒนา|e|improve
enhance|v.|เพิ่มพูน, ทำให้ดีขึ้น|m|improve
channel|n.|ช่องทาง|e|
filthy|adj.|สกปรกมาก|e|
versatile|adj.|ใช้งานได้หลากหลาย|e|
relevant|adj.|เกี่ยวข้อง|m|
consequence|n.|ผลที่ตามมา|m|effect
evidence|n.|หลักฐาน|m|
approach|n.|วิธีการ, แนวทาง|m|
factor|n.|ปัจจัย|m|
analyze|v.|วิเคราะห์|m|
indicate|v.|บ่งชี้|m|
establish|v.|ก่อตั้ง, สร้าง|m|found
maintain|v.|รักษา (ระดับ/สภาพ) ไว้|m|keep
prevent|v.|ป้องกัน|m|
resolve|v.|แก้ไข (ปัญหา)|m|
overcome|v.|เอาชนะ (อุปสรรค)|m|
persuade|v.|โน้มน้าว|m|persuade
convince|v.|ทำให้เชื่อ|m|persuade
clarify|v.|ทำให้ชัดเจน|m|
assume|v.|สันนิษฐาน, ทึกทัก|m|
inevitable|adj.|หลีกเลี่ยงไม่ได้|m|
feasible|adj.|เป็นไปได้, ทำได้จริง|m|
tangible|adj.|จับต้องได้|m|
compulsive|adj.|ห้ามใจไม่ได้|m|
gratification|n.|ความพึงพอใจที่ได้รับ|m|
foster|v.|ส่งเสริม, บ่มเพาะ|m|promote
diverse|adj.|หลากหลาย|m|
adequate|adj.|เพียงพอ|m|
abundant|adj.|อุดมสมบูรณ์, มีมากมาย|s|
widespread|adj.|แพร่หลาย|m|
prolonged|adj.|ยืดเยื้อ, ยาวนาน|m|
temporary|adj.|ชั่วคราว|m|
permanent|adj.|ถาวร|e|
vulnerable|adj.|เปราะบาง, เสี่ยงต่ออันตราย|m|
severe|adj.|รุนแรง|m|
accurate|adj.|แม่นยำ|m|
obvious|adj.|ชัดเจน, เห็นได้ชัด|s|obvious
apparent|adj.|ปรากฏชัด|s|obvious
ultimately|adv.|ในที่สุด|m|finally
eventually|adv.|ท้ายที่สุด|m|finally
especially|adv.|โดยเฉพาะอย่างยิ่ง|m|
gradually|adv.|ทีละน้อย|m|
emphasize|v.|เน้นย้ำ|m|
contribute|v.|มีส่วนช่วย, บริจาค|m|
require|v.|ต้องการ, กำหนดให้ต้องมี|m|need
involve|v.|เกี่ยวข้องกับ, รวมถึง|m|
assess|v.|ประเมิน (ค่า/ระดับ)|m|assess
attempt|v.|พยายาม|m|
deserve|v.|สมควรได้รับ|m|
obtain|v.|ได้รับมา|s|buy
reveal|v.|เปิดเผย|m|reveal
decline|v.|ลดลง, ปฏิเสธ|m|reduce
abandon|v.|ละทิ้ง|m|
cease|v.|หยุด, ยุติ|m|
contemplate|v.|ไตร่ตรอง|m|
jeopardize|v.|ทำให้ตกอยู่ในอันตราย|m|
debris|n.|เศษซาก|m|
efficient|adj.|มีประสิทธิภาพ|m|
effective|adj.|ได้ผล|m|
beneficial|adj.|เป็นประโยชน์|m|
harmful|adj.|เป็นอันตราย|m|
alternative|n.|ทางเลือก|m|
substitute|n.|สิ่งทดแทน|m|
priority|n.|สิ่งที่สำคัญอันดับแรก|m|
perspective|n.|มุมมอง|m|
tendency|n.|แนวโน้ม|m|
phenomenon|n.|ปรากฏการณ์|s|
estimate|v.|ประมาณการ|m|
acknowledge|v.|ยอมรับว่าจริง|m|accept
accede|v.|ยอมตาม|m|agree
amendment|n.|การแก้ไข (กฎหมาย/เอกสาร)|m|
discretion|n.|ดุลยพินิจ, ความรอบคอบ|m|
proactive|adj.|เชิงรุก|m|
devastating|adj.|ร้ายแรงมาก, ทำลายล้าง|m|
unpredictable|adj.|คาดเดาไม่ได้|m|
optimize|v.|ทำให้ดีที่สุด|m|
ethical|adj.|ถูกหลักจริยธรรม|m|
instant|adj.|ทันที|m|
`},
{ id: 'confused', name: 'คำที่สับสนง่าย', icon: '⚠️', data: `
affect|v.|ส่งผลต่อ|m|
effect|n.|ผล, ผลกระทบ|m|effect
accept|v.|ยอมรับ|m|accept
except|prep.|ยกเว้น|m|
advice|n.|คำแนะนำ|m|
advise|v.|ให้คำแนะนำ|m|
economic|adj.|เกี่ยวกับเศรษฐกิจ|m|
economical|adj.|ประหยัด, คุ้มค่า|m|save
borrow|v.|ยืม (มาจาก)|m|
lend|v.|ให้ยืม|m|
remember|v.|จำได้|m|
sensitive|adj.|อ่อนไหว, แพ้ง่าย|m|
sensible|adj.|มีเหตุผล|m|
bored|adj.|รู้สึกเบื่อ|m|
boring|adj.|น่าเบื่อ|m|boring
tedious|adj.|น่าเบื่อเพราะยาวและซ้ำ|m|boring
dull|adj.|จืดชืด, ไม่น่าสนใจ|m|boring
lose|v.|ทำหาย, แพ้|s|
loose|adj.|หลวม|s|
principal|n.|ครูใหญ่, ผู้อำนวยการ|s|
principle|n.|หลักการ|s|
complement|v.|เติมเต็ม, เสริมกัน|s|
compliment|n.|คำชม|s|
stationary|adj.|อยู่กับที่|s|
stationery|n.|เครื่องเขียน|s|
beside|prep.|ข้างๆ|m|
lie|v.|นอนลง, โกหก|s|
lay|v.|วาง (สิ่งของ)|s|
raise|v.|ยก (สิ่งของ) ขึ้น (มีกรรม)|s|raise
rise|v.|เพิ่มขึ้น, ลอยขึ้น (ไม่มีกรรม)|s|
historic|adj.|สำคัญทางประวัติศาสตร์|s|
historical|adj.|เกี่ยวกับประวัติศาสตร์|s|
desert|n.|ทะเลทราย|s|
dessert|n.|ของหวาน|s|
personal|adj.|ส่วนตัว|s|
personnel|n.|บุคลากร|s|
`},
];
