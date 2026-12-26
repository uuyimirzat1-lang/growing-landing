const developer = {
  name: "Мирзат Сатарова",
  position: "Frontend Developer",
  age: 17,
  projectCount: 2,
  monthsLearning: 4,
  isAvailable: true,
  contacts: {
    email: "mirzaat0909@gmail.com",
    phone: "+996 555 000 000",
    city: "Бишкек"
  },
  skills: ["HTML", "CSS", "JavaScript", "Git", "Figma"]
};





export function initProfile() {
    const put = (id, value) => document.getElementById(id).textContent = value;
    put("developer-name", developer.name);
    put("developer-position", "JavaScript Developer");
    put("developer-city", developer.contacts.city);
    put("developer-email", developer.contacts.email);
    put("stat-projects", 5);
    put("stat-experience", 8);
    put("skills-count", developer.skills.length);
    put("stat-skills", developer.skills.length);
    document.getElementById("skills-list").replaceChildren(...developer.skills.map(skill => {
        const tag = document.createElement("span");
        tag.className = "skill-badge";
        tag.textContent = skill;
        return tag;
    }));
}
