// All visible text lives here. Edit words without touching scene or UI code.
// cite: numbers from references.js.
export const CHAPTERS = [
  {
    id: 'element', nav: 'Element', title: 'Copper. An element essential to life.',
    lede: 'Your body needs a small amount of copper from food to stay healthy. It is a trace mineral that helps several enzymes do their work, including those involved in making energy and building connective tissue.', cite: [1, 10],
    body: ['Essential in small amounts. Harmful when too much builds up.'],
    cta: 'Enter the particle',
    note: 'Touch or move over the particle. Select it to begin. The glowing structure is an artistic image, not a model of a copper atom.',
  },
  {
    id: 'balance', nav: 'Balance', title: 'A carefully kept balance',
    lede: 'The body takes in the copper it can use and clears the excess. The liver is central to that balance.', cite: [10, 2],
    groupLabel: 'Follow the pathway',
    items: [
      { id: 'food', label: '1. Food', title: 'Copper arrives with food', text: ['Copper is naturally present in many foods, such as shellfish, nuts, seeds, whole grains and chocolate. For most people this is a normal, healthy part of eating.'], cite: [10] },
      { id: 'absorb', label: '2. Absorb', title: 'Absorbed and transported', text: ['Copper is absorbed mainly in the upper small intestine and carried in the blood to the liver. The body absorbs a smaller share when intake is higher.'], cite: [10] },
      { id: 'liver', label: '3. Liver', title: 'The liver directs it', text: ['The liver passes on copper the body needs. Much of the copper in blood is carried in a protein made in the liver, called ceruloplasmin.'], cite: [5, 10] },
      { id: 'bile', label: '4. Bile', title: 'Excess leaves through bile', text: ['The liver releases extra copper into bile, a fluid that flows into the intestine and leaves in stool. This is the main route out. Only a small amount normally leaves in urine.'], cite: [2, 10] },
    ],
  },
  {
    id: 'change', nav: 'Change', title: 'When the system changes',
    lede: 'Wilson\u2019s disease is a rare inherited condition caused by changes in a gene called ATP7B.', cite: [5, 2],
    groupLabel: 'Compare the two states',
    items: [
      { id: 'normal', label: 'Usual regulation', title: 'Balance maintained', text: ['The ATP7B protein moves copper within liver cells so it can join ceruloplasmin, and so the excess can be released into bile.'], cite: [5] },
      { id: 'wilson', label: 'Wilson\u2019s disease', title: 'When copper regulation is disrupted, the balance changes.', text: ['Less copper leaves through bile. It builds up gradually, first in the liver, and can later spill into the blood and settle in the brain, eyes and other organs.', 'It is autosomal recessive: a person has changes in both copies of ATP7B, usually one from each parent. Carriers with one changed copy do not have the disease. When both parents are carriers, each child has a 1 in 4 chance of having it.'], cite: [2, 5] },
    ],
    note: 'AI-generated figure; a simplified educational illustration. Not a diagnostic or quantitative model: particle numbers and speeds do not represent real amounts.',
  },
  {
    id: 'organs', nav: 'Organs', title: 'Where copper can accumulate',
    lede: 'Choose an area. These are possible effects. No one should be assumed to have all of them, and some people have no symptoms when diagnosed.', cite: [2],
    groupLabel: 'Choose an organ',
    items: [
      { id: 'liver', label: 'Liver', title: 'The liver', text: ['Copper often builds up here. It may cause:'], list: ['Liver inflammation', 'Hepatitis-like symptoms such as tiredness, nausea or jaundice', 'Fibrosis (scarring)', 'Cirrhosis (advanced scarring)', 'Acute liver failure, in some people'], after: 'Some people have no symptoms at all when they are diagnosed.', cite: [2] },
      { id: 'brain', label: 'Brain', title: 'Brain and nervous system', text: ['Copper build-up can affect how the nervous system works. It may cause:'], list: ['Tremors or uncontrolled movements', 'Difficulty with coordination', 'Changes in speech or swallowing', 'Muscle stiffness and other movement difficulties'], after: 'Many people, especially those first affected in the liver, may not have these.', cite: [2, 5] },
      { id: 'eyes', label: 'Eyes', title: 'Kayser\u2013Fleischer rings', text: ['These are copper deposits near the outer edge of the cornea, seen with a slit-lamp eye examination. They can look greenish, gold or brown.', 'Most people with neurological symptoms have them, but many with only liver disease do not. A missing ring does not rule out Wilson\u2019s disease.'], cite: [2, 7] },
      { id: 'other', label: 'Mind & body', title: 'Other possible manifestations', text: ['Wilson\u2019s disease can also involve:'], list: ['Mental health: mood, anxiety, depression, personality or behaviour changes, and less often psychosis', 'Blood cells: haemolytic anaemia', 'Kidneys: tubule problems or stones', 'Bones, joints and heart'], cite: [2] },
    ],
    note: 'AI-generated illustration, simplified and not for anatomical reference. The figure faces you, so its right side is on your left.',
  },
  {
    id: 'signs', nav: 'Signs', title: 'Recognising the signs',
    lede: 'Wilson\u2019s disease looks different from person to person. It may mainly affect the liver, movement, mental health, or a combination.', cite: [5, 6],
    groupLabel: 'Patterns of presentation',
    items: [
      { id: 'hepatic', label: 'Liver', title: 'Liver-related', list: ['Unexplained abnormal liver tests', 'Jaundice (yellowing of eyes or skin)', 'Abdominal swelling', 'Ongoing tiredness or loss of appetite'], cite: [2, 7] },
      { id: 'neuro', label: 'Movement', title: 'Neurological', list: ['Tremors', 'Changes in coordination', 'Difficulty speaking or swallowing', 'Stiffness or unusual movements'], cite: [2] },
      { id: 'psych', label: 'Mood & behaviour', title: 'Psychiatric', list: ['Changes in mood or behaviour', 'Depression or anxiety', 'Personality changes'], cite: [2, 5] },
    ],
    body: ['Signs often first appear between about 6 and 45 years, most often in the teens, but age alone cannot rule it out. They can be mistaken for other conditions.'], bodyCite: [5, 7],
    quote: 'Recognising unusual or persistent symptoms is important. A qualified healthcare professional can determine whether further investigation is needed.',
    note: 'These signs have many possible causes. This is not a symptom checker. Figure: AI-generated illustration.',
  },
  {
    id: 'diagnosis', nav: 'Answers', title: 'Finding the answers',
    lede: 'Clinicians combine history, examination and several investigations. No single test is definitive for everyone.', cite: [3, 7, 9],
    groupLabel: 'Pieces of the picture',
    items: [
      { id: 'history', label: 'History', title: 'Medical and family history', text: ['Symptoms, past health and relatives with Wilson\u2019s disease or unexplained liver or neurological illness, plus a physical examination.'], cite: [3] },
      { id: 'lft', label: 'Liver tests', title: 'Liver function tests', text: ['Blood tests such as ALT and AST can show the liver is under strain. Abnormal results do not by themselves confirm Wilson\u2019s disease.'], cite: [3] },
      { id: 'cp', label: 'Ceruloplasmin', title: 'Serum ceruloplasmin', text: ['Often low in Wilson\u2019s disease. A low result does not confirm it, and a normal result does not exclude it.'], cite: [3, 7] },
      { id: 'copper', label: 'Copper tests', title: 'Blood and 24-hour urine copper', text: ['A full day of urine is collected in a copper-free container. Urine copper is often raised. Blood copper can be low, but may be high in acute liver failure, so results need careful interpretation.'], cite: [3] },
      { id: 'eye', label: 'Eye exam', title: 'Slit-lamp examination', text: ['An eye specialist looks for Kayser\u2013Fleischer rings. Their absence does not rule out the condition.'], cite: [3, 7] },
      { id: 'gene', label: 'Genetics', title: 'ATP7B genetic testing', text: ['Can confirm the diagnosis or help when other results are unclear. Once a family\u2019s gene changes are known, it helps check relatives. Brothers and sisters of someone diagnosed should be assessed, even if they feel well.'], cite: [7, 9, 6] },
      { id: 'biopsy', label: 'Liver biopsy', title: 'Liver copper, in selected cases', text: ['A small tissue sample can be examined and its copper measured when blood and urine tests leave the question open.'], cite: [3] },
    ],
    note: 'Specialists may also use other tests, such as brain imaging, and structured scoring systems. No thresholds are shown here on purpose.',
  },
  {
    id: 'treatment', nav: 'Treatment', title: 'Treatable, with lifelong care',
    lede: 'Wilson\u2019s disease is treatable. Early diagnosis and consistent treatment can make a meaningful difference to long-term outcomes.', cite: [4, 1],
    groupLabel: 'The treatment journey',
    items: [
      { id: 'initial', label: 'Initial treatment', title: 'Bringing copper under control', text: ['Chelating medicines, such as penicillamine and trientine, bind copper so the body can remove it, largely in urine.', 'Zinc reduces how much copper the intestine absorbs, and is used in selected settings.', 'Some people are advised to limit foods especially high in copper, such as shellfish, liver, nuts, mushrooms and chocolate, particularly early on. Diet advice should come from the treating team and does not replace medicine.'], cite: [4, 7, 10] },
      { id: 'monitor', label: 'Monitoring', title: 'Checking the response', text: ['Regular reviews with blood and urine tests show whether treatment is working, and whether there are side effects or signs of too much or too little copper.', 'Tell the care team about new or worsening symptoms or side effects. Do not change or stop medicine on your own.'], cite: [4, 7, 9] },
      { id: 'longterm', label: 'Long-term care', title: 'For life, even when you feel well', text: ['Treatment generally continues for life. Feeling better does not mean it can stop: stopping may cause acute liver failure.', 'Pregnancy needs planning with specialists. Treatment is normally continued, sometimes with a dose adjustment.', 'For acute liver failure or severe liver disease, a liver transplant may be considered.'], cite: [4] },
    ],
    note: 'General information. Which medicine, how much and when are decisions for a specialist who knows the person.',
  },
  {
    id: 'closing', nav: 'Balance again', title: 'Understanding the imbalance is the first step towards managing it.',
    lede: 'Wilson\u2019s disease is rare, inherited and treatable. Awareness, timely diagnosis and lifelong care can make a difference.', cite: [1, 4, 5],
    cta: 'Replay the journey',
    note: 'This experience is for education only. It does not replace medical advice, diagnosis or treatment. If you are concerned about yourself or a family member, speak with a qualified healthcare professional. Sudden yellowing of the eyes, confusion or severe illness needs urgent medical care.',
  },
];
