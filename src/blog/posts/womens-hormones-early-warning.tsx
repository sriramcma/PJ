import React from 'react';
import { BlogPostItem } from '../types';

const RefLink: React.FC<{ n: number }> = ({ n }) => (
  <a
    href={`#ref-${n}`}
    className="plain-link text-[0.9em]"
    aria-label={`Jump to research reference ${n}`}
  >
    [{n}]
  </a>
);

interface ResearchItem {
  id: number;
  title: string;
  body: string;
  publication: string;
  url: string;
}

const researchItems: ResearchItem[] = [
  {
    id: 1,
    title: 'PCOS in India.',
    body: 'A nationwide study of women aged 18 to 40 found PCOS in 7.2% to 19.6% of women, depending on the diagnostic criteria used. Among those with PCOS, 43.2% had obesity, 24.9% metabolic syndrome and 32.9% fatty liver.',
    publication: 'JAMA Network Open, 2024',
    url: 'https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2825233',
  },
  {
    id: 2,
    title: 'PCOS renamed PMOS.',
    body: 'Renamed polyendocrine metabolic ovarian syndrome in May 2026. It affects about 1 in 8 women worldwide, more than 170 million. The new name drew on over 22,000 survey responses.',
    publication: 'Endocrine Society, 12 May 2026',
    url: 'https://www.endocrine.org/news-and-advocacy/news-room/2026/pcos-name-change',
  },
  {
    id: 3,
    title: 'PMOS and belly fat.',
    body: 'A study of visceral fat from 19 women (10 with PMOS) suggests androgens shift fat cells towards a type linked to poor insulin signalling.',
    publication: 'Nature Metabolism, 17 Nov 2026',
    url: 'https://doi.org/10.1038/s42255-026-01654-1',
  },
  {
    id: 4,
    title: 'Where women with PCOS get care.',
    body: 'Across a year of US insurance claims for nearly 100,000 women with PCOS, 78% saw primary care and 59% an OB/GYN, but only 15% an endocrinologist.',
    publication: 'Journal of the Endocrine Society, Nov 2026',
    url: 'https://academic.oup.com/jes/article/10/12/bvag265/9036349',
  },
  {
    id: 5,
    title: 'Predicting pregnancy complications.',
    body: 'Models trained on more than 440,000 pregnancies using routine records predicted complications by week 12, with accuracy scores (AUC; 1.0 is perfect, 0.5 is chance) of 0.80 for gestational diabetes, 0.79 for gestational hypertension and 0.74 for preeclampsia. Performance dropped on an outside population without retraining.',
    publication: 'Communications Health, 11 Nov 2026',
    url: 'https://www.nature.com/articles/s44528-026-00051-0',
  },
  {
    id: 6,
    title: 'Preeclampsia from an eye photo.',
    body: 'The Retina-PE model was developed on 8,616 pregnancies in Shanghai and validated on 1,507, with an AUC of 0.82 on images taken at 28 to 32 weeks.',
    publication: 'npj Digital Medicine, 17 Nov 2026',
    url: 'https://www.nature.com/articles/s41746-026-03463-y',
  },
  {
    id: 7,
    title: 'Early menopause in India.',
    body: 'In the National Family Health Survey (2019–21), 2.2% of women aged 15 to 39 and 16.2% of women aged 40 to 44 had already reached menopause.',
    publication: 'Scientific Reports, 2024',
    url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10847426/',
  },
  {
    id: 8,
    title: 'Menopause hormone therapy surge.',
    body: 'Monthly US prescriptions for women aged 40 to 74 rose from about 2 million (July 2023) to 4.9 million (June 2026), up 141%. Transdermal estrogen rose 306%. The rise began before the FDA’s November 2025 labelling change.',
    publication: 'JAMA, 19 Nov 2026',
    url: 'https://jamanetwork.com/journals/jama/article-abstract/2857044',
  },
  {
    id: 9,
    title: 'Menopause age and the brain.',
    body: 'In 893 postmenopausal US women, menopause at 50 to 55 was linked to lower levels of NfL (a nerve-damage marker), and earlier menopause to higher GDF-15 (a stress marker). Preprint, not yet peer-reviewed.',
    publication: 'medRxiv, 15 Nov 2026',
    url: 'https://www.medrxiv.org/content/10.64898/2026.11.12.26367954v1',
  },
  {
    id: 10,
    title: 'Ovarian cancer blood test.',
    body: 'In 506 women, the standard CA125 marker scored an AUC of 0.59 for telling early disease from healthy women, against 0.99 for a new blood RNA test. Retrospective; the authors say it should not change care yet.',
    publication: 'Nature Medicine, 10 Nov 2026',
    url: 'https://www.nature.com/articles/s41591-026-04732-9',
  },
  {
    id: 11,
    title: 'Endometriosis genetics.',
    body: 'The largest multi-ancestry study so far (over 1 million participants, 50,265 with endometriosis) found 58 genetic regions, 27 of them new.',
    publication: 'Nature Genetics, 20 Nov 2026',
    url: 'https://www.nature.com/articles/s41588-026-02810-9',
  },
];

export const WomensHormonesEarlyWarningContent: React.FC = () => {
  return (
    <>
      {/* Intro */}
      <div className="space-y-4">
        <p>
          In a lot of Tamil homes there’s one phrase for anything a woman’s body does that nobody wants to discuss. <em>Udambu sari illa.</em> The body isn’t right. Periods, pregnancy, “the change”, all of it goes under that one line, said quietly, and then everyone moves on to something else.
        </p>
        <p>
          And when it’s not the body, it’s the mood. She snapped at dinner? Mood. Crying before her period? Mood. Hot flushes at 47? That’s just age, every woman goes through it.
        </p>
        <p>Let me tell you about Meena.</p>
        <p>
          Meena isn’t a real person. I’ve put her together from the research, and from things most of us have heard at home at some point. You probably know a Meena. You might be one.
        </p>
        <p>
          This is about four moments in her life when her hormones were trying to warn her about something. Every time, the people around her, doctors included, heard mood.
        </p>
        <p className="text-[15px] sm:text-[16px] text-[#6E6B65] dark:text-[#9E9A92]">
          (The small numbers in brackets, like <RefLink n={1} />, point to the research at the end. I kept the data there so the story could breathe a bit.)
        </p>
      </div>

      {/* Chapter 1 */}
      <section className="space-y-4">
        <h2 className="text-[19px] sm:text-[21px] font-medium text-[#1A1A1A] dark:text-[#E8E4DE]">
          Meena at 22: “It’ll settle after marriage”
        </h2>
        <p>
          Meena’s periods have a mind of their own. Five weeks, then seven, then nothing for three months. There’s some hair on her chin her cousins don’t have, and she’s putting on weight even though she eats the same idli and sambar as everyone else at home.
        </p>
        <p>Her periamma has the usual answer. “It’ll all settle after marriage.”</p>
        <p>
          It doesn’t settle. Eventually there’s a scan, and a gynaecologist says PCOS. Pills to bring the cycles back on track, and a gentle line about losing a few kilos. The whole conversation is about her ovaries. And, though nobody says it out loud, about the grandchildren.
        </p>
        <p>
          What Meena isn’t told is that this was never really about her ovaries. This year the condition got a new name, PMOS (polyendocrine metabolic ovarian syndrome), because the old name kept sending doctors to look in the wrong place <RefLink n={2} />. It’s a hormone and metabolism problem. It’s common in India, and a lot of the women who have it also have obesity, metabolic syndrome or fatty liver <RefLink n={1} />. A recent lab study even hints at the how: the extra male hormones seem to nudge belly fat cells into a type that’s bad at handling insulin <RefLink n={3} />.
        </p>
        <p>
          So those irregular periods at 22? That was her body’s first note about her sugar and her heart, maybe 25 years down the line. Nobody checked her sugar. Nobody checked her cholesterol. Nobody wrote “metabolic risk” anywhere in her file.
        </p>
        {/* Optional personal/clinic story slot #1 (anonymous LIVF or family anecdote) */}
      </section>

      {/* Chapter 2 */}
      <section className="space-y-4">
        <h2 className="text-[19px] sm:text-[21px] font-medium text-[#1A1A1A] dark:text-[#E8E4DE]">
          Meena at 31: the stress test nobody signs up for
        </h2>
        <p>
          Meena gets pregnant at 31. It took two years, and a quantity of free advice about temples and fasting she’d rather not think about.
        </p>
        <p>
          Around the seventh month a routine test shows high sugar. Gestational diabetes. Her BP starts creeping up too. So there’s a diet chart, finger pricks every morning, and a last few weeks that are mostly worry. The baby’s fine. Everybody breathes again. Six weeks after delivery she’s discharged, and the diabetes and the BP go into the file as “pregnancy, resolved”.
        </p>
        <p>
          I’ve come to think of pregnancy as a stress test nobody signs up for. It’s the biggest hormonal swing most of us will ever go through, and it pushes the heart and the metabolism hard. If a woman’s body struggles with that, it isn’t just a nine-month blip. It’s a preview.
        </p>
        <p>
          What’s new is how early you can see it coming. One group trained models on hundreds of thousands of ordinary pregnancy records (nothing fancy, just what clinics already collect) and by week 12 they could pick out which women were likely to get gestational diabetes or high blood pressure <RefLink n={5} />. Another team predicted preeclampsia from a photo of the back of the eye. An eye photo <RefLink n={6} />. I wouldn’t put either in every clinic tomorrow. Both were built on data from one region, and they need testing on women like Meena. But the signal is there, months before the finger pricks start.
        </p>
        <p>Her pregnancy told us something about her heart. And then we closed the file.</p>
      </section>

      {/* Chapter 3 */}
      <section className="space-y-4">
        <h2 className="text-[19px] sm:text-[21px] font-medium text-[#1A1A1A] dark:text-[#E8E4DE]">
          Meena at 43: “Every woman goes through it”
        </h2>
        <p>Meena’s periods stop when she’s 43.</p>
        <p>
          She tells her mother on the phone, half laughing, and her mother says, “Same with me.” Then come the night sweats. Then the fog, where she walks into the kitchen and stands there trying to remember why. At work she starts putting everything on sticky notes. At home she’s told to adjust. She doesn’t mention it to a doctor, because what would she even say?
        </p>
        <p>
          She isn’t rare. In India, quite a lot of women reach menopause in their early forties, and some before 40 <RefLink n={7} />. An early menopause means more years without estrogen, and estrogen does a lot of quiet work for the heart, the bones and the brain.
        </p>
        <p>
          The brain part is where things are moving fastest. A new study (still a preprint, not peer-reviewed yet) found that women whose menopause came later had lower levels of a nerve-damage marker in their blood decades on, while earlier menopause went with higher levels of a stress marker <RefLink n={9} />. Early days. But it fits with a lot of other work: when your hormones change, and how old you are when it happens, leaves a mark.
        </p>
        <p>
          There’s a hopeful bit to this chapter, though. Women have stopped quietly adjusting. In the US, prescriptions for menopause hormone therapy have more than doubled in three years, and patches and gels have gone up even faster <RefLink n={8} />. What I love is that it started before the regulators changed anything. Women did that. They read, they talked to each other, and they walked in and asked.
        </p>
        <p>Meena’s daughters will ask. Meena didn’t think she was allowed to.</p>
      </section>

      {/* Chapter 4 */}
      <section className="space-y-4">
        <h2 className="text-[19px] sm:text-[21px] font-medium text-[#1A1A1A] dark:text-[#E8E4DE]">
          Meena at 56: the cardiologist is surprised
        </h2>
        <p>
          At 56, at a cousin’s wedding, Meena gets a tight feeling in her chest climbing the stairs to the hall. Her son drives her to the hospital. The tests come back: high sugar, high cholesterol, early heart disease.
        </p>
        <p>
          The cardiologist looks at her file and says, “This is a bit surprising. You’ve never had any problems.”
        </p>
        <p>
          Except she had. At 22, at 31, at 43. Each one written down by a different doctor, in a different file, each of them looking at their own small piece of her.
        </p>
        <p>
          The gynaecologist saw her periods. The obstetrician saw her pregnancy and then let her go. The GP saw her BP. Now a cardiologist sees her heart. Nobody ever held the whole thing.
        </p>
        <p>
          I don’t think this is about bad doctors. Most of the ones I know are overworked and trying hard. It’s how we’ve built the system. Women with PMOS are actually in clinics quite often, but they keep landing with people who aren’t looking at their metabolism, and very few ever see a hormone specialist <RefLink n={4} />. Some of our tools are old, too. The usual blood marker for ovarian cancer is barely better than a coin toss at catching it early. A new test did far better in a recent study, though it isn’t ready for patients yet <RefLink n={10} />. And we’re still working out the basic genetics of something as common as endometriosis <RefLink n={11} />. In 2026.
        </p>
        <p>
          So we don’t miss these signs because they’re hidden. We miss them because nobody is paid, trained or set up to read a woman’s hormonal life as one story.
        </p>
        <p>
          That cardiologist shouldn’t have been surprised. Meena’s body had been telling us for 34 years.
        </p>
      </section>

      {/* Last Chapter */}
      <section className="space-y-6">
        <div className="space-y-4">
          <h2 className="text-[19px] sm:text-[21px] font-medium text-[#1A1A1A] dark:text-[#E8E4DE]">
            What Meena needed
          </h2>
          <p>
            Meena didn’t need a miracle drug or a new gadget. She needed one person, at any of those four points, to say: this matters, let me write it down.
          </p>
        </div>

        <div className="space-y-4">
          <h3 className="text-[17px] sm:text-[18px] font-medium text-[#1A1A1A] dark:text-[#E8E4DE]">
            If you’re a woman reading this
          </h3>
          <p>
            You’re the only one who has been there for your whole story, so keep it with you. Note down three things and take them to every doctor you see, not only your gynaecologist.
          </p>
          <ol className="space-y-3 list-decimal pl-6">
            <li>
              <strong className="font-medium text-[#1A1A1A] dark:text-[#E8E4DE]">Your cycles.</strong> Were they regular in your twenties? Painful enough that you missed college or work? Did anyone ever say PCOS (now PMOS)?
            </li>
            <li>
              <strong className="font-medium text-[#1A1A1A] dark:text-[#E8E4DE]">Your pregnancies.</strong> Any high sugar, high BP or preeclampsia? That’s part of your heart history, not just your delivery story.
            </li>
            <li>
              <strong className="font-medium text-[#1A1A1A] dark:text-[#E8E4DE]">Your menopause.</strong> When did your periods stop, or start changing? If it was before 45, say so, and ask what it means for your heart and bones.
            </li>
          </ol>
          <p>And if someone waves it off as mood, ask again. Or ask someone else.</p>
        </div>

        <div className="space-y-4">
          <h3 className="text-[17px] sm:text-[18px] font-medium text-[#1A1A1A] dark:text-[#E8E4DE]">
            If you’re building for women’s health
          </h3>
          <p>Founders, product people, doctors, investors: Meena’s life is more or less a product brief.</p>
          <ul className="space-y-3 list-disc pl-6">
            <li>
              <strong className="font-medium text-[#1A1A1A] dark:text-[#E8E4DE]">Build the timeline, not another app.</strong> We have period trackers. We have menopause chatbots. What we don’t have is one record that goes with a woman from her first period to her last, so the next doctor sees what the last one saw.
            </li>
            <li>
              <strong className="font-medium text-[#1A1A1A] dark:text-[#E8E4DE]">Join up the departments.</strong> Gynaecology, obstetrics, endocrinology and cardiology barely talk to each other today. If a note from her gynaecologist at 22 showed up as a flag for her physician at 45, that would do more good than most new diagnostics.
            </li>
            <li>
              <strong className="font-medium text-[#1A1A1A] dark:text-[#E8E4DE]">Train on women like Meena.</strong> A model built on one population tends to wobble on another. Indian women need tools built and tested on Indian women.
            </li>
            <li>
              <strong className="font-medium text-[#1A1A1A] dark:text-[#E8E4DE]">Follow the women.</strong> They’re already asking for menopause care in huge numbers, well ahead of the system. Build where they’re going.
            </li>
          </ul>
          {/* Optional personal/clinic story slot #2 (LIVF or PayPal joined-up record anecdote) */}
        </div>

        <div className="space-y-4 pt-2">
          <p>
            Our grandmothers were told to bear it. Our mothers were told it was normal. Meena was told it was mood.
          </p>
          <p>
            I’d like our daughters to be the first ones whose bodies actually get heard. Because those hormones were never just mood. They were the first warning she ever got.
          </p>
        </div>
      </section>

      {/* Research list */}
      <footer className="pt-8 border-t border-[#1A1A1A]/10 dark:border-[#E8E4DE]/10 text-[14px] sm:text-[15px] space-y-4">
        <div className="space-y-1">
          <h2 className="text-[17px] sm:text-[18px] font-medium text-[#1A1A1A] dark:text-[#E8E4DE]">
            The research behind Meena’s story
          </h2>
          <p className="text-[#6E6B65] dark:text-[#9E9A92]">
            Meena is a composite. The research behind each chapter is real.
          </p>
        </div>
        <ol className="space-y-3 list-none pl-0 text-[#6E6B65] dark:text-[#9E9A92]">
          {researchItems.map((item) => (
            <li
              key={item.id}
              id={`ref-${item.id}`}
              className="scroll-mt-8 flex gap-2.5 leading-[1.6]"
            >
              <span className="shrink-0 font-medium text-[#1A1A1A] dark:text-[#E8E4DE]">
                [{item.id}]
              </span>
              <span>
                <strong className="font-medium text-[#1A1A1A] dark:text-[#E8E4DE]">
                  {item.title}
                </strong>{' '}
                {item.body}{' '}
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="plain-link"
                >
                  {item.publication}
                </a>
              </span>
            </li>
          ))}
        </ol>
      </footer>
    </>
  );
};

export const womensHormonesEarlyWarningPost: BlogPostItem = {
  id: 'womens-hormones-early-warning',
  slug: 'womens-hormones-early-warning',
  title: 'Your Hormones Are Talking. Are We Listening?',
  seoTitle: "Your Hormones Are Talking: What Women's Hormones Can Predict About Your Health",
  metaDescription:
    "One woman's story, from her first irregular period to her last, and what her hormones were trying to tell her, and us, all along.",
  author: 'Padmini Janaki',
  readTime: '8 min read',
  date: '26 Nov 2026',
  excerpt:
    "One woman's story, from her first irregular period to her last, and what her hormones were trying to tell her, and us, all along.",
  tags: ["Women's Health", 'Hormones', 'Health Tech'],
  Content: WomensHormonesEarlyWarningContent,
};
