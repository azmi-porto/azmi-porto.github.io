const projects = [
  {
    id: 'ngebon', title: 'Ngebon', category: 'design', type: 'Mobile app · Personal finance',
    summary: 'Keeping track of what friends owe each other.',
    problem: 'After a shared meal, remembering who paid and what each person ordered can turn a small expense into an awkward conversation.',
    design: 'I designed two flows. Record keeps a debt visible to both friends. Divide splits a bill according to each person’s spending. A tree on the home screen changes as debt grows, giving the balance a visual cue.',
    credit: 'Interface design by Shafira Putri Azmi Imani.',
    file: '1BEPprzqj-jwH0KObZzvR3wlbOEqMNrI9', secondary: '1eeQRbjSwEn4f0ZQIhzPHXLQwn7XQcR84',
    images: ['ngebon0', 'ngebon1'], alt: ['Ngebon home screen showing a tree and balances', 'Ngebon expense entry screen']
  },
  {
    id: 'finplify', title: 'Finplify', category: 'design', type: 'Dashboard · Small business',
    summary: 'A clearer view of a small business’s finances.',
    problem: 'A small business owner needs to know how much cash is available, which bills are due, and whether the books are up to date.',
    design: 'Our team brought a performance dashboard, recurring payments, and bookkeeping into one product concept. The deck traces those ideas from a lean canvas to screens for the first two MVP stages.',
    credit: 'A team project with Salsabila Asyifa Shalehah, Bryan Eagan, and Tania Junardi Chua.',
    file: '1YnrOg283_T2fyHt5mo00sGfjrxfHqxYW', images: ['finplify0'], alt: ['Finplify financial performance dashboard']
  },
  {
    id: 'periplus', title: 'Periplus 2.0', category: 'design', type: 'UX redesign · Book retail',
    summary: 'From finding a book to following its delivery.',
    problem: 'Buying a book can involve several decisions before checkout. Readers may need to compare editions, check a store’s stock, or read a review.',
    design: 'I mapped the mobile shopping journey from browsing and search to payment and order tracking. The case study pairs early wireframes with detailed screens for filters, store availability, reviews, and payment outcomes.',
    credit: 'An independent redesign study by Shafira Putri Azmi Imani.',
    file: '1PBAVHASuDvZO-ccgUZS7JB6dhGAC4T7Y', images: ['periplus0', 'periplus1'], alt: ['Periplus mobile bookstore home screen', 'Periplus book catalog screen']
  },
  {
    id: 'bank', title: 'Bank ABC', category: 'strategy', type: 'Business case · Retail banking',
    summary: 'Rethinking a retail bank’s digital customer journey.',
    problem: 'In this case, customer numbers are growing while retail profitability and market share are under pressure.',
    design: 'The presentation examines changes in Indonesia’s banking market and considers how digital services, product offers, and cross-selling could help the case bank attract and retain customers.',
    file: '1vtZpcaZtvr-LMk8bX4whtT_e5xL8-5LV'
  },
  {
    id: 'tableau', title: 'Tableau Public', category: 'strategy', type: 'Business case · Product strategy',
    summary: 'Choosing the first audience for a free product.',
    problem: 'Which launch audience could help a free visualization tool grow awareness of Tableau’s paid enterprise product?',
    design: 'I compared four audiences, including journalists and knowledge workers, looking at their reach, use cases, and potential to become enterprise customers. The deck walks through the trade-offs behind the proposed launch strategy.',
    credit: 'Analysis of a Stanford Graduate School of Business case.', file: '1SWU8sF3yI6vpppYiL2QDRcjvUVFnATvG'
  },
  {
    id: 'business', title: 'Ngebon', category: 'strategy', type: 'Business plan · Mobile product',
    summary: 'Turning an everyday bill-splitting problem into a product plan.',
    problem: 'Friends want a clear record of shared expenses without making a casual exchange feel formal.',
    design: 'The business plan starts with an empathy map, then develops the service concept, market analysis, launch goals, and financial plan behind Ngebon.',
    file: '1eeQRbjSwEn4f0ZQIhzPHXLQwn7XQcR84'
  },
  {
    id: 'scale', title: 'SCALE', category: 'strategy', type: 'Learning materials · Case analysis',
    summary: 'A module on how to approach a business case.',
    problem: 'Case competition participants need a way to frame a problem and compare possible responses.',
    design: 'Module 1 brings together materials on SWOT analysis, the Ansoff matrix, customer journey mapping, and common mistakes in case analysis.',
    file: '1-MkLEzaMkpTSHEBqXTjSpjshbtp8cp0E'
  }
];
const experience = [
  ['Apr 2025 – Present', 'Shopee', 'Regional S&R&A&C Product Operations', 'I coordinate feature testing and rollout across eight markets. For Price Competitiveness BuyBox and New Item Supply Boosting, I helped define quality checks, track performance, and align regional and local teams. Both projects received OPA awards.'],
  ['Oct 2024 – Apr 2025', 'Traveloka', 'Product Management Intern', 'On the Fraud and Operational Excellence team, I wrote product requirements, assessed third-party APIs, and tested automation tools before rollout.'],
  ['Jun – Aug 2024', 'Accenture Indonesia', 'Technology Intern', 'I supported deployments with Jenkins and AWS, documented services, and kept teams informed about release progress.'],
  ['Aug – Dec 2023', 'Telkomsel', 'IT Business Analyst & Partnership Intern', 'I worked with IT and business teams to assess requests, clarify available resources, and document how proposed solutions would be delivered.'],
  ['May – Aug 2023', 'Bank Jago', 'Customer Value Management Intern', 'I used interviews, surveys, and competitor research to build customer personas and help teams decide what to investigate next.'],
  ['Jul – Oct 2022', 'SerMorpheus', 'Product Manager Intern', 'I supported work on event creator and marketing dashboards, taking ideas through research, requirements, wireframes, and evaluation.']
];
const dialog = document.querySelector('#window');
const body = document.querySelector('#windowbody');
const gallery = document.querySelector('#gallery');
const fileUrl = id => 'https://drive.google.com/file/d/' + id + '/view';
const cvUrl = 'azmi-professional-resume.pdf';
const linkedinUrl = 'https://www.linkedin.com/in/azmiimani/';

function cover(project) {
  if (!project.images) {
    return '<div class="cover strategy-cover ' + project.id + '" aria-hidden="true"><strong>' + project.title + '</strong></div>';
  }
  const pictures = project.images.map((name, i) =>
    '<img loading="lazy" src="' + name + '.webp" alt="' + project.alt[i] + '">'
  ).join('');
  return '<div class="cover ' + project.id + (project.images.length > 1 ? ' phones' : '') + '">' + pictures + '</div>';
}
function renderGallery(category) {
  gallery.innerHTML = projects.filter(project => project.category === category).map(project =>
    '<button class="card" data-project="' + project.id + '" aria-label="Open ' + project.title + ' case study">' + cover(project) +
    '<div class="cardtext"><small>' + project.type + '</small><h3>' + project.title + '</h3><p>' + project.summary + '</p></div></button>'
  ).join('');
  document.querySelectorAll('[data-filter]').forEach(button =>
    button.setAttribute('aria-pressed', button.dataset.filter === category)
  );
}
function externalLink(url, label, style = 'textlink') {
  return '<a class="' + style + '" href="' + url + '" target="_blank" rel="noopener">' + label + '</a>';
}
function openWindow(filename, markup) {
  document.querySelector('#filename').textContent = filename;
  body.innerHTML = markup;
  body.scrollTop = 0;
  dialog.showModal();
  document.body.classList.add('modal-open');
  document.querySelector('#close').focus({preventScroll: true});
}
function projectWindow(project) {
  const label = project.category === 'design' ? 'Design approach' : 'Inside the deck';
  openWindow(project.id + '.portfolio',
    '<span class="eyebrow">' + project.type + '</span><h2 id="window-title">' + project.title + '</h2>' +
    cover(project) + '<h3>The question</h3><p>' + project.problem + '</p><h3>' + label + '</h3><p>' + project.design + '</p>' +
    (project.credit ? '<p>' + project.credit + '</p>' : '') +
    '<div class="actions">' + externalLink(fileUrl(project.file), 'Open original deck', 'action') +
    (project.secondary ? externalLink(fileUrl(project.secondary), 'Read the business plan') : '') + '</div>'
  );
}
const panels = {
  education() {
    openWindow('Education',
      '<span class="eyebrow">2020–2024</span><h2 id="window-title">Education.</h2>' +
      '<article class="role"><h3>Institut Teknologi Bandung</h3><p>Information System and Technology<br>Graduated cum laude · GPA 3.56/4.00</p></article>' +
      '<h3>Scholarship</h3><p>Pertamina Foundation Scholarship</p>' +
      '<h3>Coursework</h3><p>Product management, software engineering, database management, and system requirements analysis.</p>' +
      '<h3>Campus activities</h3><p>Techno Entrepreneur Club ITB and IEEE ITB Student Branch.</p>' +
      '<div class="actions">' + externalLink(cvUrl, 'Open my CV', 'action') + '</div>');
  },
  experience() {
    const roles = experience.map(([date, company, role, description]) =>
      '<article class="role"><small>' + date + '</small><h3>' + company + '</h3><strong>' + role + '</strong><p>' + description + '</p></article>'
    ).join('');
    openWindow('experience.txt', '<span class="eyebrow">Career history</span><h2 id="window-title">Experience.</h2>' + roles +
      '<div class="actions">' + externalLink(cvUrl, 'Read my résumé', 'action') + '</div>');
  },
  contact() {
    openWindow('contact.txt', '<span class="eyebrow">Get in touch</span><h2 id="window-title">Say hello.</h2>' +
      '<p>For a conversation about product operations, UX, or a project you’ve seen here, you can reach me by email or LinkedIn.</p><div class="actions"><a class="action" href="mailto:shfrazmii@gmail.com">shfrazmii@gmail.com</a>' + externalLink(linkedinUrl, 'Connect on LinkedIn') + '</div>');
  }
};

document.addEventListener('click', event => {
  const panel = event.target.closest('[data-panel]');
  const filter = event.target.closest('[data-filter]');
  const card = event.target.closest('[data-project]');
  if (panel) panels[panel.dataset.panel]();
  if (filter) renderGallery(filter.dataset.filter);
  if (card) projectWindow(projects.find(project => project.id === card.dataset.project));
});
document.querySelector('#close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
});
dialog.addEventListener('close', () => document.body.classList.remove('modal-open'));
const formatter = new Intl.DateTimeFormat('en-GB', {timeZone:'Asia/Jakarta', hour:'2-digit', minute:'2-digit', hour12:false});
function updateClock() {document.querySelector('#clock').textContent = formatter.format(new Date()) + ' WIB';}
updateClock();
setInterval(updateClock, 15000);
renderGallery('design');

function startComputerGreeting() {
  const heroComputer = document.querySelector('.visual');
  if ('IntersectionObserver' in window) {
    const welcomeObserver = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      heroComputer.classList.add('introducing');
      welcomeObserver.disconnect();
    }, {threshold: 0.5});
    welcomeObserver.observe(heroComputer);
  } else {
    heroComputer.classList.add('introducing');
  }
}

const arrival = document.querySelector("#arrival");
if (arrival?.open) {
  arrival.addEventListener("close", startComputerGreeting, {once: true});
} else {
  startComputerGreeting();
}
