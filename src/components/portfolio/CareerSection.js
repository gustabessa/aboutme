function formatCurrentTenure(startYear, startMonth, locale) {
  const dateParts = new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'numeric',
    timeZone: 'America/Sao_Paulo',
  }).formatToParts(new Date());
  const year = Number(dateParts.find(part => part.type === 'year').value);
  const month = Number(dateParts.find(part => part.type === 'month').value);

  const totalMonths = (year - startYear) * 12 + month - startMonth;
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const duration = [new Intl.NumberFormat(locale, { style: 'unit', unit: 'year', unitDisplay: 'long' }).format(years)];
  if (months) {
    duration.push(new Intl.NumberFormat(locale, { style: 'unit', unit: 'month', unitDisplay: 'long' }).format(months));
  }
  return new Intl.ListFormat(locale).format(duration);
}

export default function CareerSection({ career, locale }) {
  return (
    <section className="section trajectory" id="trajetoria" aria-labelledby="titulo-trajetoria">
      <h2 id="titulo-trajetoria">{career.title}<span>.</span></h2>
      <div>
        <article className="job">
          <p className="eyebrow">{formatCurrentTenure(2022, 2, locale)} · 2022 — {career.present}</p>
          <h3>Grão Direto</h3>
          <p>{career.graoDireto}</p>
          <ul className="job-areas">
            <li>
              <h4>AgFintech</h4>
              <p>{career.agfintech}</p>
            </li>
            <li>
              <h4>{career.grainTrading.title}</h4>
              <p>{career.grainTrading.description}</p>
            </li>
            <li>
              <h4>{career.whatsapp.title}</h4>
              <p>{career.whatsapp.description}</p>
            </li>
          </ul>
        </article>
        <article className="job">
          <p className="eyebrow">{career.mduTenure} · 2020 — 2022</p>
          <h3>M-DU Tecnologia</h3>
          <p>{career.mdu}</p>
        </article>
        <article className="job">
          <p className="eyebrow">{career.iftmTenure} · 2019 — 2021</p>
          <h3>IFTM</h3>
          <p>{career.iftm}</p>
        </article>
      </div>
    </section>
  );
}
