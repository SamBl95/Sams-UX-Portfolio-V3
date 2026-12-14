// Shared facts used by the homepage, work index and related-case-study links.
// Keep context-specific descriptions in each page/component.
// Approximate reading time: 225 words/minute plus 10 seconds per image, rounded up; includes optional evidence.
export const projects = [
  {slug:"fraud-reporting",title:"Simplifying fraud and scam reporting",organisation:"Santander UK",sector:"Financial services",readTime:"6 min read"},
  {slug:"capita",title:"Supporting GDS assessment and improving a government service",organisation:"Capita",sector:"Government services",readTime:"4 min read"},
  {slug:"i-exchange",title:"i-Exchange knowledge base overhaul",organisation:"Santander UK",sector:"Financial services",readTime:"19 min read"},
  {slug:"debt-advice",title:"Designing a more supportive entry journey into debt advice",organisation:"Independent design challenge",sector:"Financial services",readTime:"12 min read"},
  {slug:"matalan",title:"Establishing a user-centred design culture",organisation:"Matalan",sector:"Retail",readTime:"6 min read"},
  {slug:"digital-adoption",title:"Encouraging digital adoption without compromising customer choice",organisation:"Santander UK",sector:"Financial services",readTime:"3 min read"},
  {slug:"cassi",title:"Cassi: AI chatbot feedback redesign",organisation:"Santander UK",sector:"Financial services",readTime:"12 min read"},
  {slug:"community",title:"Community support forum redesign",organisation:"Santander UK",sector:"Financial services",readTime:"12 min read"}
].map(project => ({...project,kind: ["matalan","capita","debt-advice","digital-adoption"].includes(project.slug) ? "insight" : "case-study",href:`/case-studies/${project.slug}`}));

export const insightTitles = {"matalan":"Building a design culture when there isn't one","capita":"Finding opportunities when your access is limited","debt-advice":"When organisational boundaries become customer problems","digital-adoption":"Improving digital adoption without taking away customer choice"};
