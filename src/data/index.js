// Контент сайта. Раньше эти записи грузились из Base44 при каждом открытии
// страницы; теперь они лежат в JSON рядом и попадают в сборку.
// Править: меняйте нужный *.json (порядок задаёт поле order).
import speakers from "./Speaker.json";
import logos from "./Logo.json";
import invites from "./Invite.json";
import feedbacks from "./Feedback.json";
import schools from "./Shkola.json";
import faq from "./FAQ.json";
import partners from "./Partner.json";
import communityClubs from "./CommunityClub.json";
import cities from "./City.json";

export { speakers, logos, invites, feedbacks, schools, faq, partners, communityClubs, cities };

export const speakersByAppearance = (appearance) =>
  speakers.filter((s) => s.appearance?.some((a) => appearance.includes(a)));

export const logosByType = (type) => logos.filter((l) => l.partner_type === type);

export function shuffle(items) {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
