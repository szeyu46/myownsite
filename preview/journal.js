'use strict';
const sketch=(paths,viewBox='0 0 64 64')=>'<svg viewBox="'+viewBox+'" class="sketch" aria-hidden="true">'+paths+'</svg>';
const art={
  cards:'<path fill="#ed966d" d="M10 8l28 3-6 43L5 49Z"/><path fill="#125169" d="M20 14l32-6 7 42-31 6Z"/><path d="m38 21 3 7 8 1-7 5 3 8-7-4-6 5 1-8-6-5 8-1Z" fill="#ffcf6f" stroke="#ffcf6f"/>',
  bowl:'<path d="M6 31c3 18 13 22 26 22 12 0 22-7 25-22Z" fill="#78c5be"/><path d="M15 31q2-15 12-7 7-12 14-1 7-2 8 8" fill="#fff9e5"/><path d="M27 28 50 8M36 26 58 13M9 37q25 7 45 0M20 54h24"/>',
  shop:'<path fill="#ffdf90" d="M10 25h44v30H10Z"/><path fill="#f48765" d="M4 25 10 8h42l8 17q-5 10-14 1-6 8-14 0-6 8-14 0-7 7-14-1Z"/><path d="M17 26 21 8m11 17V8m14 17L42 8M34 54V37h12v17"/><path fill="#fff8ea" d="M17 37h10v8H17Z"/>',
  drive:'<path d="M8 32 16 16q15-4 32 0l8 16" fill="#98d2ce"/><path d="M4 34q28-7 56 0v15H4ZM11 50v6h9v-6m23 0v6h9v-6" fill="#ffc866"/><path d="M5 24h6m42 0h6M14 40h5m26 0h5M26 44h12" stroke-width="4"/>',
  tv:'<path d="M22 5l10 10 11-9M15 57l3-4m24 0 4 4"/><rect x="5" y="16" width="54" height="37" rx="6" fill="#f599a3"/><rect x="11" y="22" width="31" height="24" rx="5" fill="#fef4df"/><path d="M49 27h3m-3 7h3m-3 7h3M20 35l4 4 8-10"/>',
  sun:'<g fill="#ffc458"><circle cx="32" cy="32" r="15"/><path d="M32 3v8M32 53v8M3 32h8m42 0h8M12 12l6 6m28 28 6 6m-40 0 6-6m28-28 6-6"/></g><path d="M26 30h1m10 0h1M27 37q5 5 10 0"/>',
  moon:'<path fill="#efac67" d="M28 7a26 26 0 1 0 27 32Q19 44 28 7Z"/><path fill="#ffdc74" d="m45 8 2 8 8 2-8 3-2 7-3-7-7-3 7-2Z"/>',
  star:'<path fill="#ffc768" d="m32 5 8 17 19 2-14 13 4 20-17-10-17 10 4-20L4 24l20-2Z"/><path d="M15 13 9 6M53 9l-6 6M31 23l-4 5-6 1"/>'
};
const repository='https://github.com/szeyu46';
const liveSite='https://szeyu46.github.io/';
