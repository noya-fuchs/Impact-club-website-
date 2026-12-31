// All site content lives here. New files go in the media folder.
// An item without img / src / title shows as an empty placeholder.
window.IMPACT = {

  // Floating logos. x,y = center in % of the screen, w = width in px on a 1440px screen,
  // depth = how far it follows the mouse, m = [x, y] on a phone
  logos: [
    { name: 'Tulip Winery', img: 'media/logo-tulip.png', x: 9, y: 51, w: 138, depth: 34, m: [16, 10] },
    { name: 'Strauss', img: 'media/logo-strauss.png', x: 25, y: 54, w: 142, depth: 46, m: [40, 15] },
    { name: 'EY', img: 'media/logo-ey.png', x: 15, y: 69, w: 82, depth: 28, m: [63, 10.5] },
    { name: 'Good Company', img: 'media/logo-good.png', x: 27, y: 78, w: 172, depth: 50, m: [22, 71] },
    { name: 'J-Impact', img: 'media/logo-jimpact.png', x: 8, y: 83, w: 158, depth: 22, m: [80, 16] },
    { name: 'Pitango', img: 'media/logo-pitango.png', x: 75, y: 52, w: 168, depth: 44, m: [57, 70] },
    { name: 'BeeHero', img: 'media/logo-beehero.png', x: 91, y: 54, w: 172, depth: 30, m: [85, 75] },
    { name: 'Nura', img: 'media/logo-nura.png', x: 72, y: 71, w: 88, depth: 52, m: [89, 11] },
    { name: 'Bluewhite', img: 'media/logo-bluewhite.png', x: 84, y: 69, w: 134, depth: 36, m: [38, 77] },
    { name: 'SFI', img: 'media/logo-sfi.png', x: 93, y: 82, w: 142, depth: 20, m: [12, 78] },
    { name: 'Savannah', img: 'media/logo-savannah.png', x: 78, y: 86, w: 92, depth: 40, m: [63, 77] }
  ],

  // The full-screen semester A film: wide for computers, tall for phones
  film: { src: 'media/film.mp4', tall: 'media/film-tall.mp4' },

  // The back of a card shows only what exists: role, text, year of the visit, logo (dark: true = light logo on navy).
  // on: 'YYYY-MM-DD' makes the visit read as upcoming until that day has passed; soon: true does so with no date
  speakers: [
    { name: 'Royi Itzhaki', year: 2026, role: 'Founder and CEO, Tulip Winery', img: 'media/speaker-royi.webp', logo: 'media/logo-tulip.png',
      text: 'Runs a true impact business: a boutique winery where people with special needs are part of the work.' },
    { name: 'Cecile Blilious', year: 2026, role: 'Impact investing', img: 'media/speaker-cecile.webp', logo: 'media/logo-pitango.png',
      text: 'Founded Impact First Investments, led Impact and Sustainability at Pitango, and co-founded GITA, a global nonprofit for the impact-tech community.' },
    { name: 'Shachar Botzer', year: 2026, role: 'Good Company', img: 'media/speaker-shachar.webp', logo: 'media/logo-good.png',
      text: 'Co-founder and managing partner of Good Company, a venture capital fund that backs early-stage, purpose-driven companies.' },
    { name: 'Lee Singer', year: 2026, role: 'ESG and Corporate Responsibility, Strauss Group', img: 'media/speaker-lee.webp', logo: 'media/logo-strauss.png',
      text: 'Leads ESG strategy and corporate responsibility at Strauss Group, in Israel and worldwide. She spoke about turning a social and environmental vision into measurable results across thousands of suppliers.' },
    { name: 'Avi Laufer', year: 2026, role: 'VP Marketing and Strategy, Strauss Group', img: 'media/speaker-avi.webp', logo: 'media/logo-strauss.png',
      text: 'Formerly CEO of Strauss Coffee Israel. He took us behind the scenes of marketing that shapes reality, and how a giant corporation can lead consumer and cultural change.' },
    { name: 'Rave Halfon', year: 2026, role: 'Bizz.AI', img: 'media/speaker-rave.webp', logo: 'media/logo-ogen.png', dark: true,
      text: 'Connects technology with social impact, and founded the Bizz.AI program.' },
    { name: 'Itay Zatelny', year: 2026, role: 'EY Israel', img: 'media/speaker-itay.webp', logo: 'media/logo-ey.png',
      text: 'Founded the innovation and sustainability practice at EY Israel.' },
    { name: 'Itay Azogui', year: 2026, role: 'Founder, Savannah', img: 'media/speaker-azogui.webp', logo: 'media/logo-savannah.png',
      text: 'A Reichman graduate in economics and sustainability. He bootstrapped Savannah to connect African developers with global tech companies, creating stable jobs on the continent. It was recently sold to Commit.' },
    { name: 'Ben Alfi', year: 2026, role: 'Co-Founder and CEO, Bluewhite', img: 'media/speaker-ben.webp', logo: 'media/logo-bluewhite.png',
      text: 'A former Air Force pilot who turns existing tractors into autonomous ones. The goal: fewer chemicals, a smaller carbon footprint on the farm, and a more resilient food supply.' },
    { name: 'Hagit Freud', year: 2026, role: 'Managing Director, Nura Global Innovation Lab', img: 'media/speaker-hagit.webp', logo: 'media/logo-nura.png',
      text: 'Connects Israeli innovation with global development challenges: food insecurity, water scarcity and fragile health systems. She previously worked in East Africa on large-scale HIV prevention.' },
    { name: 'Idan Megidish', year: 2026, role: 'Philanthropic Fund Manager', img: 'media/speaker-idan.webp',
      text: 'Five-time social impact founder, formerly at Lightricks, and a member of The Israeli Forum for Impact Economy.' },
    { name: 'Hilit Sagie', year: 2026, role: 'Marketing, Philanthropy and Investor Relations Manager, SFI', img: 'media/speaker-hilit.webp', logo: 'media/logo-sfi.png',
      text: 'Holds an MBA specializing in impact. SFI builds social impact bonds and impact measurement tools, so that social change in Israel can be funded by results.' },
    { name: 'Eran Sandhaus', year: 2025, role: 'Co-Founder, J-IMPACT', img: 'media/speaker-eran.webp', logo: 'media/logo-jimpact.png', dark: true,
      text: 'Manages a fund that invests in companies aiming for both financial return and social value, in fields such as health, food and clean energy.' },
    { name: 'Eshel Lipman', year: 2023, role: 'Extantia Capital', img: 'media/speaker-eshel.webp',
      text: 'Electrical engineer, entrepreneur and co-founder of the Israeli energy-tech community Ignite The Spark. Invests in energy and climate at Extantia Capital.' },
    { name: 'Amit Peri', year: 2023, role: 'Investment Partner, Bridges Israel', img: 'media/speaker-amit.webp',
      text: 'Works closely with the portfolio companies and manages deal flow. He comes from strategy consulting at Monitor Deloitte, with deep experience in financial models and market analysis.' },
    { name: 'Yuval Regev', year: 2027, role: 'Co-Founder, BeeHero', img: 'media/speaker-yuval.webp', logo: 'media/logo-beehero.png', on: '2027-01-03',
      text: 'BeeHero uses sensors and AI to keep bee colonies healthy and make pollination more precise, helping protect the bees our food supply depends on.' },
    { name: 'Amir Menachem', year: 2027, role: 'Founder, Five Fingers', img: 'media/speaker-amir.webp', soon: true,
      text: 'A former naval commando officer who started Five Fingers in 2014 with his father, Yoram. The movement uses sport and teamwork to raise young people who care and give back to their community.' }
  ],

  // The semester A journey
  track: [
    { week: 'Meetup 1', date: 'Nov 1', title: 'Opening event', sub: 'Cecile Blilious' },
    { week: 'Meetup 2', date: 'Nov 8', title: 'Good Company', sub: 'Shachar Botzer' },
    { week: 'Meetup 3', date: 'Nov 22', title: 'Impact at Strauss', sub: 'Lee Singer and Avi Laufer' },
    { week: 'Meetup 4', date: 'Nov 29', title: 'EY and Bizz.AI', sub: 'Itay Zatelny and Rave Halfon' },
    { week: 'Meetup 5', date: 'Dec 8', title: 'Tulip Winery', sub: 'Royi Itzhaki' },
    { week: 'Meetup 6', date: 'Dec 13', title: 'Savannah', sub: 'Itay Azogui' },
    { week: 'Meetup 7', date: 'Dec 20', title: 'Impact Hackathon' },
    { week: 'Meetup 8', date: 'Dec 27', title: 'Hackathon Final', end: true },
    { week: 'Meetup 9', on: '2027-01-03', date: 'Jan 3', title: 'BeeHero', sub: 'Yuval Regev' },
    { week: 'Meetup 10', date: 'Coming soon', title: 'Closing meetup', sub: 'Amir Menachem, Five Fingers' }
  ],

  // The yearbook, newest year first. role = degree only. current: true gives the highlighted frame.
  // linkedin: turns the name into a link with the LinkedIn icon; leave it out when there is none
  managers: [
    { years: '2026-2027', current: true, people: [
      { name: 'Liri Cohen', linkedin: 'https://www.linkedin.com/in/liri-cohen-', role: 'Economics, Sustainability and Data', img: 'media/mgr-liri.webp',
        text: 'Originally from Mitzpe Hila, now living in Tel Aviv. After a year of service with the Jewish Agency in Los Angeles I served as an education officer in Maglan, then worked with Diaspora Jewry at Masa in Jerusalem and at JNF in Sydney. After six more months of traveling the world, I landed in my studies. Alongside them I work in a student position at a renewable energy and electricity trading company. I started at the Impact Club as a participant and fell in love with the work and the community. This year I am excited to come full circle and lead it as a club manager.' },
      { name: 'Noya Fuchs', linkedin: 'https://www.linkedin.com/in/noya-fuchs-438705399', role: 'Psychology and Business Administration', img: 'media/mgr-noya.webp',
        text: 'Originally from Shimshit in the Jezreel Valley, now living in Herzliya. I took on managing the club this year because I want to be part of the strongest community at Reichman: the Entrepreneurship Club, and IMPACT in particular. I have always believed that every person, and especially every business, should leave a mark on the world, and that real success is measured not only by the bottom line but also by doing good. That is close to the values of yoga, which are part of my life and which I teach in my free time. I am also an operations coordinator at Lahak Aviation, a company that works, among other things, in saving lives.' },
      { name: 'Daniel Rotstein', linkedin: 'https://www.linkedin.com/in/daniel-rotstein', role: 'Economics and Sustainability', img: 'media/mgr-daniel.webp',
        text: 'From Tel Aviv. I spent my military service as a fighter and commander in the Multidimensional Unit. When there are no classes, the best chance of finding me is somewhere in the waves, or on a plane on the way to explore a new place on the globe. I took on managing the club this year for the simplest reason there is: to meet and connect people who share the same drive. People who understand that real success is measured by the value we leave behind, and who want to take an active part in creating real impact and something better.' },
      { name: 'Shachar Mendelson', linkedin: 'https://www.linkedin.com/in/shachar-mendelson', role: 'Entrepreneurship and Business Administration', img: 'media/mgr-shachar.webp',
        text: 'From Tel Aviv. After serving as a fighter in Duvdevan I traveled the world, and today I lead community events and serve in the reserves, living and breathing action. This year I am taking part in managing the Impact Club because I want to be part of a community of people who believe in sustainability, entrepreneurship and social action. Come be part of a group of people who dream big and are on their way to making the world a better place.' }
    ] },
    { years: '2025-2026', people: [
      { name: 'Leelu Alfi', linkedin: 'https://www.linkedin.com/in/leelu-alfi-528292256', role: 'Economics, Entrepreneurship and Data Science', img: 'media/mgr-leelu.webp',
        text: 'From Tel Aviv, originally too. I served in the Mamram unit and then worked at Dell Technologies for almost three years. Today I work at Varana Capital and keep combining the business world with meaningful work. I am also a personal stylist who lives and breathes fashion. This year I will manage the Impact Club out of a real passion for change, and a wish to learn how entrepreneurship and business can carry values of love for the country, sustainability and positive influence.' },
      { name: 'Noga Yaish', role: 'Sustainability and Government', img: 'media/mgr-noga.webp',
        text: 'Living in Tel Aviv, originally from Emek Hefer. In the army I served as a field observer and as a combat intelligence operations room officer, roles that taught me about responsibility, leadership and thinking broadly. Today I am a Pilates instructor who loves sports, movement and above all the sea. This year I manage the Impact Club out of true love for sustainability, entrepreneurship and social action. I believe every change starts with a small step, a good idea and people who believe it is possible to do good.' },
      { name: 'Ori Berger', linkedin: 'https://www.linkedin.com/in/ori-berger-%F0%9F%8F%A1-1b5a5725b', role: 'Economics, Entrepreneurship and Data Science', img: 'media/mgr-ori.webp',
        text: 'From Herzliya, originally from Yehud. I served in a range of army roles, and for the past two years I have been a reserve officer in the Egoz unit. I am also an entrepreneur working in the Balkans, connecting Israel with the countries of the region in innovation, investment and culture. This year I will manage the Impact Club because I want to be part of a community of people who believe in work with meaning, initiative and social responsibility. I am looking forward to a time full of new opportunities, inspiration and real influence.' },
      { name: 'Tal Erlich', linkedin: 'https://www.linkedin.com/in/tal-erlich-computerscience', role: 'Computer Science and Entrepreneurship', img: 'media/mgr-tal.webp',
        text: 'From Tel Aviv, originally from Mevaseret Zion. I served as a company commander in the Egoz unit, and in my last role as deputy commander of Sayeret Yael in the Yahalom unit. I work, serve in the reserves and spend every free moment in the sea. This year I will manage the club because I want to be part of a community of entrepreneurs who think differently: people who dream big, want to succeed and make money, but do not give up on meaning.' },
      { name: 'Yoav Izkovich', role: 'Business Administration and Entrepreneurship', img: 'media/mgr-yoav.webp',
        text: 'From Tel Aviv, originally from Binyamina. After a first semester as part of the club, in which I learned a lot both professionally and personally, I understood how much influence this place can have. This semester I am joining the management team, wanting to take it one more step forward and create a meaningful experience for everyone.' }
    ] },
    { years: '2024-2025', people: [
      { name: 'Elad Hershkovitz', role: 'Economics and Entrepreneurship', img: 'media/mgr-elad.webp',
        text: 'From Caesarea. For the past year I have mostly been a reservist in the paratroopers, Brigade 646. In more normal times I am a team lead at a startup called Lynxight, which monitors swimmers in the water and detects distress. In 2021 I opened Benniz, a neighborhood bar in Binyamina. I am a Maccabi Haifa fan, and in my free time I love snowboarding, diving, surfing and enjoying life. I am excited and happy to manage the Impact Club and to help bring the fascinating world of impact to the students who join us this year, with the best entrepreneurs and managers in the field.' },
      { name: 'Rotem Lev-Ran Shimoni', role: 'Sustainability and Government', img: 'media/mgr-rotem.webp',
        text: 'From Modiin. I worked on a marine conservation venture as part of the GreenBiz club, and I mentored Sustainability and Government students during orientation week 2024. I am an environmental activist for the sea: a team member and content writer on Mediterranean issues at Plastic Free Israel, and I join and organize beach cleanups with Zalul and the international organization 4Ocean. I am also a member of Horizon, the space leaders community of the Israel Space Agency. I love exploring, diving and traveling the world, especially in my favorite countries, Australia and New Zealand.' }
    ] },
    { years: '2022-2023', people: [
      { name: 'Tal Inbar', role: 'Business Administration and Entrepreneurship', img: 'media/mgr-inbar.webp',
        text: 'Originally from a moshav in the Gilboa, and for the last three years from Tel Aviv. After an amazing semester in the Impact Club, I am excited to manage it this year.' },
      { name: 'Noam Benari', linkedin: 'https://www.linkedin.com/in/noam--benari', role: 'Communications, Interactive Specialization', img: 'media/mgr-noam.webp',
        text: 'Originally from Jerusalem, now living in Herzliya. I have always looked for a way to make money and combine it with social or environmental work that gives me real satisfaction. Last year I took part in the club as a member and discovered the field of impact, which opened a door to a new world for me. I am very excited to manage the club this year and look forward to a year full of challenges and learning.' },
      { name: 'Bar Hadad', role: 'Entrepreneurship and Business Administration', img: 'media/mgr-bar.webp',
        text: 'From Herzliya. I grew up in the Jezreel Valley in an Israeli home where love of the land and love of people were always the highest value, and I have taken part in many social and community activities in Israel and abroad. My connection to sustainability and innovation led me to this degree, to deepen my knowledge of both. Today I manage the Impact Club at Reichman together with Noam and Tal. It is a hands-on club that brings the burning issues of the business and social sectors to the table and combines them.' }
    ] }
  ]
};
