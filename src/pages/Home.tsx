import { Fragment, useEffect, useState } from 'react';
import { siteUrl, sitePath } from '../config/urls';
import { Icon } from '../components/Icon';
import { QADemo } from '../components/QADemo';
import { EducationCertificate } from '../components/EducationCertificate';
import {
  profiles,
  skills,
  job,
  portfolioProjects,
  labs,
  answers,
  type Direction,
} from '../data/portfolio';
import '../styles/portfolio.css';

function Header() {
  const [open, setOpen] = useState(false),
    [dark, setDark] = useState(false);
  useEffect(() => {
    if (open) document.querySelector<HTMLAnchorElement>('#nav a')?.focus({ preventScroll: true });
    function close(e: MouseEvent) {
      if (!(e.target as Element).closest('#menu')) setOpen(false);
    }
    function escape(e: KeyboardEvent) {
      if (e.key === 'Escape' && open) {
        setOpen(false);
        document.getElementById('menu')?.focus();
      }
    }
    document.addEventListener('click', close);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('click', close);
      document.removeEventListener('keydown', escape);
    };
  }, [open]);
  return (
    <header>
      <div className="wrap row">
        <a className="logo" href="#about">
          <svg viewBox="0 0 48 34" fill="currentColor">
            <path d="M0 3h8l6 19 7-19h8L18 31h-8zm31 0h7L27 31h-7zm8 0h9L35 17l10 14h-9l-9-14z" />
          </svg>
          kutuzov.online
        </a>
        <nav id="nav" className={open ? 'show' : ''}>
          <a href="#experience">Опыт</a>
          <a href="#skills">Навыки</a>
          <a href="#projects">Проекты</a>
          <a href="#qa">QA-лаборатория</a>
          <a href="#automation">Автоматизация</a>
          <a href="#education">Образование</a>
          <a href="#contacts">Контакты</a>
        </nav>
        <div className="row" style={{ height: 'auto', gap: 8 }}>
          <button
            className="icon"
            id="theme"
            aria-label="Тёмная тема"
            aria-pressed={dark}
            onClick={() =>
              setDark(document.documentElement.classList.toggle('dark'))
            }
          >
            <Icon name={dark ? 'sun' : 'moon'} />
          </button>
          <button
            className="icon"
            id="menu"
            aria-label="Меню"
            aria-expanded={open}
            aria-controls="nav"
            onClick={() => setOpen(!open)}
          >
            <Icon name="menu" />
          </button>
        </div>
      </div>
    </header>
  );
}
function Hero({ direction }: { direction: Direction }) {
  const { role, bio } = profiles[direction];
  return (
    <section className="hero" id="about">
      <svg
        viewBox="0 0 900 600"
        preserveAspectRatio="none"
        className="waves"
        aria-hidden="true"
      >
        {Array.from({ length: 36 }, (_, i) => (
          <path
            key={i}
            d={`M0 ${430 + i * 7} C360 ${620 - i * 13} 460 ${55 + i * 17} 920 ${15 + i * 9}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.15"
          />
        ))}
      </svg>
      <div className="wrap intro">
        <div>
          <div className="status">Открыт к предложениям</div>
          <h1>Виталий Кутузов</h1>
          <div id="role">{role}</div>
          <p id="bio">{bio}</p>
          <div className="meta">
            <span>
              <Icon name="pin" />
              Новосибирск
            </span>
            <span>
              <Icon name="laptop" />
              Удалённая работа
            </span>
          </div>
          <div className="actions">
            <a
              className="btn blue"
              id="pdf"
              href={siteUrl('/Kutuzov-' + direction + '.pdf')}
              download
            >
              <Icon name="download" /> <span>Скачать</span>резюме
            </a>
            <a
              className="btn"
              href="https://t.me/Raziel_No_Flag"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="tg" />
              Telegram
            </a>
            <a
              className="btn"
              aria-label="GitHub"
              href="https://github.com/vkuzov"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="git" />
              <span className="ghtext">GitHub</span>
            </a>
          </div>
        </div>
        <div className="photo">
          <img
            src={siteUrl('/images/vitaly-profile.png')}
            alt="Виталий Кутузов"
          />
        </div>
      </div>
    </section>
  );
}
function Tags({ items }: { items: string[] }) {
  return (
    <div className="taglist">
      {items.map((item) => (
        <span key={item}>{item}</span>
      ))}
    </div>
  );
}
function Paragraphs({ items }: { items: readonly string[] }) {
  return (
    <>
      {items.map((text) => (
        <p key={text}>{text}</p>
      ))}
    </>
  );
}
function Experience() {
  return (
    <section className="block" id="experience">
      <h2>Опыт работы</h2>
      <div>
        <article className="job">
          <Icon name="bag" />
          <div>
            <h3>{job.title}</h3>
            <div className="sub">{job.company}</div>
            <span className="date">{job.dates}</span>
            <Paragraphs items={job.paragraphs} />
            <Tags items={job.tags} />
          </div>
        </article>
        <details style={{ marginTop: 24, borderTop: '1px solid var(--line)' }}>
          <summary>Предыдущий технический опыт</summary>
          <p>Санаторий «Озеро Карачи» · Ноябрь 2022 — январь 2025</p>
          <p>
            Светозвукооператор. Настраивал и проверял световое и звуковое
            оборудование перед мероприятиями.
          </p>
        </details>
      </div>
    </section>
  );
}
function Skills({ direction }: { direction: Direction }) {
  const first = direction === 'all' ? 'qa' : direction;
  return (
    <section className="block" id="skills">
      <h2>Навыки</h2>
      <div id="skillset">
        {[...skills]
          .sort((a, b) => Number(b.id === first) - Number(a.id === first))
          .map((skill) => (
            <details key={skill.id} open={skill.id === first}>
              <summary>{skill.title}</summary>
              <Paragraphs items={skill.paragraphs} />
            </details>
          ))}
      </div>
    </section>
  );
}
function Projects() {
  return (
    <section className="block" id="projects">
      <h2>Проектный опыт</h2>
      <div>
        {portfolioProjects.map((project) => {
          const featured = !('icon' in project);
          const body = (
            <>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              {featured && (
                <Tags
                  items={['React', 'TypeScript', 'PHP API', 'GitHub Actions']}
                />
              )}
              {project.links.map(({ href, label }, i) => (
                <Fragment key={href}>
                  {i > 0 && ' · '}
                  <a className="link" href={href}>
                    {label}
                  </a>
                </Fragment>
              ))}
              {'detail' in project && (
                <details>
                  <summary>{project.detail.title}</summary>
                  <Paragraphs items={project.detail.paragraphs} />
                  {featured && (
                    <a className="link" href={siteUrl('/projects/starfood/')}>
                      Подробный кейс Starfood
                    </a>
                  )}
                </details>
              )}
            </>
          );
          return featured ? (
            <article key={project.title} className="feature">
              <img
                src={siteUrl('/images/starfood-home.png')}
                width="1440"
                height="900"
                style={{ height: 'auto' }}
                loading="lazy"
                alt="Главная страница Starfood"
              />
              <div className="sub">Разработка · QA · CI/CD</div>
              {body}
            </article>
          ) : (
            <article key={project.title} className="project">
              <div className="tile">
                <Icon name={project.icon} />
              </div>
              <div>{body}</div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
function Lab({ lab }: { lab: (typeof labs)[number] }) {
  const [index, select] = useState(0),
    [result, show] = useState('');
  function run() {
    if (lab.id === 'ticket') return show(answers[index]);
    show(
      [-1, 0, 1]
        .map((n) => {
          const x = [600, 1000, 8][index] + n;
          return (
            x +
            (index === 2 ? ' симв.' : ' ₽') +
            ' — ' +
            [
              n < 0 ? 'платная доставка' : 'бесплатная доставка',
              n > 0 ? 'скидка применяется' : 'без скидки',
              n < 0 ? 'отклонить' : 'принять',
            ][index]
          );
        })
        .join('\n'),
    );
  }
  return (
    <div className="lab">
      <small>{lab.model}</small>
      <h3>{lab.title}</h3>
      <p>{lab.text}</p>
      <label htmlFor={lab.id}>{lab.label}</label>
      <div className="pick">
        <select
          id={lab.id}
          onChange={(e) => {
            select(e.target.selectedIndex);
            show('');
          }}
        >
          {lab.options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      </div>
      <button className="btn blue" id={lab.action} onClick={run}>
        {lab.button}
      </button>
      <output id={lab.output} aria-live="polite">
        {result}
      </output>
    </div>
  );
}
function Automation() {
  return (
    <section className="block" id="automation">
      <h2>Автоматизация и ИИ</h2>
      <div>
        <h3>Как я выпускаю обновления Starfood</h3>
        <p>
          С помощью Codex и Claude разбираю задачу, уточняю граничные случаи и
          проверяю изменения. Дальше работу по проверке и публикации выполняет
          GitHub Actions.
        </p>
        <div className="job">
          <Icon name="bug" />
          <div>
            <h3>Проверка бизнес-логики</h3>
            <p>
              После отправки изменений в GitHub запускаются тесты. Они проверяют
              цены, условия доставки и ответы API. Если обязательная проверка не
              проходит, публикация останавливается.
            </p>
          </div>
        </div>
        <div className="job">
          <Icon name="code" />
          <div>
            <h3>Публикация на REG.RU</h3>
            <p>
              Сервер сверяет контрольную сумму архива и состав файлов релиза.
              После загрузки автоматические проверки подтверждают, что сайт
              доступен и работает новая версия.
            </p>
          </div>
        </div>
        {labs.map((lab) => (
          <Lab key={lab.id} lab={lab} />
        ))}
        <p style={{ marginTop: 16, fontSize: 14 }}>
          Обе модели работают в браузере на готовых примерах. Внешние сервисы и
          языковые модели не подключены.
        </p>
      </div>
    </section>
  );
}
function Contacts() {
  return (
    <section className="block" id="contacts">
      <h2>Контакты</h2>
      <div>
        <h3>Обсудим вакансию?</h3>
        <p>Новосибирск · UTC+7</p>
        <a className="link" href="mailto:raskolnikofsibir@gmail.com">
          raskolnikofsibir@gmail.com
        </a>
        <br />
        <a className="link" href="tel:+79775939014">
          +7 (977) 593-90-14
        </a>
        <div className="actions">
          <a className="btn blue" href="https://t.me/Raziel_No_Flag">
            Написать в Telegram
          </a>
          <a className="btn" href="https://github.com/vkuzov">
            GitHub
          </a>
          <button className="btn" onClick={() => window.print()}>
            Распечатать
          </button>
        </div>
      </div>
    </section>
  );
}
function currentDirection(): Direction {
  const key = sitePath(location.pathname).slice(1);
  return Object.hasOwn(profiles, key) ? (key as Direction) : 'all';
}
export default function Home() {
  const [direction, setDirection] = useState(currentDirection);
  useEffect(() => {
    const back = () => setDirection(currentDirection());
    window.addEventListener('popstate', back);
    if (location.hash)
      document.fonts.ready.then(() =>
        document.getElementById(location.hash.slice(1))?.scrollIntoView(),
      );
    return () => window.removeEventListener('popstate', back);
  }, []);
  useEffect(() => {
    document.title = 'Виталий Кутузов — ' + profiles[direction].role;
  }, [direction]);
  function change(key: Direction) {
    if (direction !== key)
      history.pushState({}, '', siteUrl(key === 'all' ? '/' : '/' + key + '/'));
    setDirection(key);
    window.scrollTo(0, 0);
  }
  const sections = {
    experience: <Experience />,
    skills: <Skills key={direction} direction={direction} />,
    projects: <Projects />,
    qa: <QADemo />,
    automation: <Automation />,
  };
  return (
    <>
      <a className="skip-link" href="#main">
        Перейти к содержимому
      </a>
      <Header />
      <main id="main">
        <Hero direction={direction} />
        <div className="wrap">
          <div className="tabs" aria-label="Направление" role="group">
            <strong>Направление</strong>
            <button
              data-key="all"
              aria-pressed={direction === 'all'}
              className={direction === 'all' ? 'selected' : ''}
              onClick={() => change('all')}
            >
              <Icon name="grid" />
              Общий профиль
            </button>
            <button
              data-key="qa"
              aria-pressed={direction === 'qa'}
              className={direction === 'qa' ? 'selected' : ''}
              onClick={() => change('qa')}
            >
              <Icon name="bug" />
              Тестирование
            </button>
            <button
              data-key="automation"
              aria-pressed={direction === 'automation'}
              className={direction === 'automation' ? 'selected' : ''}
              onClick={() => change('automation')}
            >
              <Icon name="spark" />
              Автоматизация
            </button>
            <button
              data-key="development"
              aria-pressed={direction === 'development'}
              className={direction === 'development' ? 'selected' : ''}
              onClick={() => change('development')}
            >
              <Icon name="code" />
              Разработка
            </button>
          </div>
          <div id="sections">
            {profiles[direction].order.map((id) => (
              <Fragment key={id}>{sections[id]}</Fragment>
            ))}
          </div>
          <EducationCertificate />
          <Contacts />
          <footer className="foot">
            Виталий Кутузов<a href="#about">Наверх</a>
          </footer>
        </div>
      </main>
    </>
  );
}
