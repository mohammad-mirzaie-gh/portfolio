import { FULL_NAME_FA } from "@/lib/seo";

const SKILLS = [
  ["برنامه‌نویس بک‌اند", "طراحی API و سرویس‌های سمت سرور با Node.js، NestJS، Express و TypeScript؛ REST، GraphQL، gRPC و WebSocket."],
  ["توسعه‌دهندهٔ فول‌استک", "توسعهٔ وب و طراحی سایت با React و Next.js، از رابط کاربری تا سرور."],
  ["پایگاه داده", "طراحی و مدل‌سازی داده با PostgreSQL، MySQL، MongoDB، Redis و Prisma."],
  ["دواپس و زیرساخت", "استقرار نرم‌افزار با Docker، Nginx و لینوکس، همراه با Git و GitLab."],
  ["امنیت وب", "احراز هویت، کنترل دسترسی، OWASP Top 10 و بررسی آسیب‌پذیری‌ها."],
];

const QUESTIONS = [
  ["محمد میرزایی غینری کیست؟", "برنامه‌نویس و مهندس نرم‌افزار ساکن تهران با بیش از ۵ سال تجربهٔ توسعهٔ بک‌اند و فول‌استک، و دانشجوی مهندسی پزشکی در دانشگاه آزاد اسلامی واحد تهران مرکزی."],
  ["چه همکاری‌هایی انجام می‌دهد؟", "توسعهٔ بک‌اند و API، طراحی پایگاه داده، استقرار نرم‌افزار و بازبینی امنیت؛ به‌صورت دورکاری، ترکیبی یا حضوری."],
  ["چه پروژه‌های متن‌بازی دارد؟", "ویرایشگر متن Regal Text Editor و ماژول nestjs-smsir که در npm منتشر شده‌اند."],
];

export default function PersianProfile() {
  // closed by default so the page reads as an English site; the text is still in the page for search engines
  return (
    <details className="wrap fa" id="farsi" lang="fa" dir="rtl">
      <summary>{FULL_NAME_FA} (محمد میرزائی) · برنامه‌نویس و مهندس نرم‌افزار</summary>
      <h2>{FULL_NAME_FA}، <em>برنامه‌نویس و مهندس نرم‌افزار</em></h2>
      <p>در حال حاضر مهندس ارشد نرم‌افزار در شرکت امن افزار هوشمند یارا (<a href="https://yarasec.ir" target="_blank" rel="noopener">yarasec.ir</a> · <a href="https://yarasec.com" target="_blank" rel="noopener">yarasec.com</a>) است و وب‌سایت این شرکت را هم ساخته است.</p>
      <p className="fa-lead">محمد میرزایی (میرزائی)، برنامه‌نویس و مهندس نرم‌افزار در تهران است. او محصولات وب را از طراحی پایگاه داده و API تا استقرار و امنیت می‌سازد و روی پروژه‌های فروشگاهی، مدیریتی و متن‌باز کار کرده است.</p>
      <ul>
        {SKILLS.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}
      </ul>
      <div className="faq">
        {QUESTIONS.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      </div>
    </details>
  );
}
