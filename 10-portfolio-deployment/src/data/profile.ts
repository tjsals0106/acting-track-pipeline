// Only filled-in fields are shown on the site: empty `location`, `stats`, `representation` or link `href` values are hidden.
export const profile = {
  name: '임선민',
  role: '배우',
  headline: '버티는 고요함, 겨누는 분노.',
  intro:
    '매일 독백 연습으로 연기의 폭을 넓혀 가는 영상·무대 배우. 절제된 통제와 폭발하는 대립, 그 사이의 조용한 무너짐까지.',
  location: '',
  stats: [] as { label: string; value: string }[],
  representation: [] as { label: string; name: string; detail: string }[],
  links: [
    { label: '010-2598-8493', href: 'tel:+821025988493' },
    { label: 'Email', href: '' },
    { label: 'Instagram', href: '' },
    { label: 'IMDb / Casting profile', href: '' },
  ],
};
