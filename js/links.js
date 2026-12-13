// 주소의 #to=이름 을 data-name 링크에 이어 붙여, 어느 페이지로 가도 이름이 따라가게 한다.
import { readName, nameHash } from './story.js';

const name = readName(location.hash);
if (name) {
  for (const a of document.querySelectorAll('a[data-name]')) a.href = a.getAttribute('href').split('#')[0] + nameHash(name);
  const to = document.getElementById('to-line');
  if (to) { to.textContent = `${name}에게 전할 이야기`; to.hidden = false; }
}
