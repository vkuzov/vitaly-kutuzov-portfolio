const icons = {
  spark: 'M10 3Q10 12 2 13Q10 14 10 22Q11 14 19 13Q11 12 10 3ZM19 2v6m-3-3h6',
  moon: 'M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z',
  sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
  menu: 'M3 6h18M3 12h18M3 18h18',
  pin: 'M20 10q0 5-8 12-8-7-8-12a8 8 0 1 1 16 0M15 10a3 3 0 1 0-6 0 3 3 0 1 0 6 0',
  laptop: 'M4 16V5h16v11M2 17h20l-2 3H4Z',
  download: 'M12 3v12m-5-5 5 5 5-5M3 15v5h18v-5',
  tg: 'M2 11 22 3l-4 18-7-5-4 3 1-6 10-7-8 9 1 1',
  git: 'M9 22v-4c-4 1-4-2-6-3M15 22v-4c0-1 0-2-1-2 5-1 7-3 7-7q0-2-2-4l.2-3-4 1.5q-3-1-6 0L5 2l.2 3Q3 7 3 9c0 4 2 6 7 7q-1 1-1 2',
  grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  head: 'M3 14v-3a9 9 0 0 1 18 0v7q0 4-7 4M3 12h4v7H4l-1-1zM21 12h-4v6h4',
  bug: 'M7 10a5 5 0 0 1 10 0v6a5 5 0 1 1-10 0zM7 10h10M12 14v7M10 5 8 2m6 3 2-3M7 10 3 7m4 7H2m5 3-4 3m14-10 4-3m-4 7h5m-5 3 4 3',
  code: 'M7 6l-6 6 6 6M17 6l6 6-6 6M14 3l-4 18',
  bag: 'M2 7h20v13H2zM8 7V3h8v4M2 12q10 4 20 0M12 13v3',
};
export function Icon({ name }: { name: keyof typeof icons }) {
  return (
    <i data-i={name}>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d={icons[name]} />
      </svg>
    </i>
  );
}
