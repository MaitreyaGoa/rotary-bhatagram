/* ============================================================
   Rotary Club of Bhatagram: club roster 2026–27
   The Board and charter members shown on the website come from
   this file (not from the admin panel), so they always match the
   charter. To change a name, role or photo, edit this file.
   Photos live in assets/members/<id>.jpg (portrait, 3:4).
   ============================================================ */
window.RC_CLUB = {
  theme: "Create Lasting Impact",
  themeNote: "Rotary International theme 2026–27",
  clubNo: "228477",

  /* Board of Directors 2026–27, in order of precedence */
  board: [
    { id: "nikhil",      name: "Nikhil Jayant Dixit",          role: "President",                      work: "Director, Shree Damodar Auto Body Builders Pvt. Ltd." },
    { id: "aparna",      name: "Aparna Amoncar",               role: "Secretary & President-Elect",    work: "Director, Amoncar Classic Catering Services Pvt. Ltd." },
    { id: "shruthi",     name: "Shruthi Siddesh Jirage",       role: "Treasurer",                      work: "Proprietor, Jirage Consultancy Services" },
    { id: "abhishek",    name: "Abhishek R. Lawanis",          role: "Membership Chair",               work: "Operations Manager, IWAS Products" },
    { id: "sandeep",     name: "Sandeep Morajkar",             role: "Public Image Chair",             work: "General Manager, Mineral Resources" },
    { id: "vishvesh",    name: "Vishvesh Kotkar",              role: "Rotary Foundation Chair",        work: "Business" },
    { id: "rohan-fadte", name: "Rohan Fadte",                  role: "Sergeant-at-Arms",               work: "Advocate" },
    { id: "anushree",    name: "Anushree Turi",                role: "Club Administration",            work: "Business Partner, Turi Azulejos and Pottery" },
    { id: "shubhalaxmi", name: "Shubhalaxmi Nikhil Dixit",     role: "Service Projects",               work: "GM, HR and Admin, Shree Damodar Auto Body Builders Pvt. Ltd." },
    { id: "shweta",      name: "Shweta Jayesh Naik",           role: "Young Member Contact",           work: "Proprietor, Chamunda Infrastructure" },
    { id: "maitreya",    name: "Maitreya Hinde",               role: "Bulletin Editor",                work: "STEM Educator, Hinde Classes" }
  ],

  /* Charter members who are not on the Board */
  members: [
    { id: "rupesh",  name: "Rupesh Narayan Thanekar",     work: "" },
    { id: "anant",   name: "Anant Digambar Kunkalikar",   work: "Construction business" },
    { id: "anugrah", name: "Anugrah Ghatwal",             work: "Advocate" },
    { id: "rohan-s", name: "Rohan Ravindra Shirodkar",    work: "Advocate" },
    { id: "prajkta", name: "Prajkta Vishant Shirodkar",   work: "Business" },
    { id: "adhish",  name: "Adhish Ravalnath Pednekar",   work: "Co-Founder, Buddy’s Eduworld · Founder, Panther Alpha" },
    { id: "sahil",   name: "Sahil Dattaram Shetye",       work: "Architect" }
  ],

  /* Members with a photo in assets/members/ */
  photos: ["nikhil","aparna","shruthi","abhishek","sandeep","vishvesh","rohan-fadte","anushree","shubhalaxmi","shweta","maitreya","anant","prajkta","adhish"],

  /* Shown in the calendar and the home countdown, in place of any
     older entry with the same title */
  events: [
    { id: "e-charter", title: "Charter Installation Ceremony", date: "2026-12-18", time: "18:00",
      venue: "Momentz Banquet Hall, Vathadev, Sarvan, Bicholim",
      description: "Our club receives its charter and the Board of Directors 2026–27 is installed. Installation Officer: Rtn. Ajay Menon, DGSC, RID 3170. Chief Guest: Rtn. Chandrkant Shetye, MLA Bicholim. Followed by fellowship and dinner.",
      replaces: ["Installation & Charter Ceremony", "Charter Installation Ceremony"] }
  ]
};
