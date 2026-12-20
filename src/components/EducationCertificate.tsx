import { useRef } from 'react';
import { siteUrl } from '../config/urls';
export function EducationCertificate() {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <section className="block" id="education">
        <h2>Образование</h2>
        <div>
          <div className="cert">
            <button onClick={() => dialog.current?.showModal()}>
              <img
                loading="lazy"
                src={siteUrl('/images/skillbox-certificate.jpg')}
                alt="Увеличить сертификат Skillbox"
              />
            </button>
            <div>
              <h3>Инженер по ручному тестированию 3.0</h3>
              <p>Skillbox · 17 июля 2026 · SKB00498790</p>
              <button
                className="link"
                onClick={() => dialog.current?.showModal()}
              >
                Посмотреть сертификат
              </button>
            </div>
          </div>
          <div className="project">
            <div>
              <h3>Электромонтёр</h3>
              <p>Татарский политехнический колледж · 2016</p>
            </div>
          </div>
        </div>
      </section>
      <dialog ref={dialog} aria-label="Сертификат Skillbox">
        <img
          src={siteUrl('/images/skillbox-certificate.jpg')}
          alt="Сертификат Виталия Кутузова"
        />
        <div className="actions">
          <button className="btn" onClick={() => dialog.current?.close()}>
            Закрыть
          </button>
          <a
            className="link"
            href={siteUrl('/images/skillbox-certificate.jpg')}
            target="_blank"
            rel="noreferrer"
          >
            Открыть оригинал
          </a>
        </div>
      </dialog>
    </>
  );
}
