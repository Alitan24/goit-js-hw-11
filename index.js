import{S as u,i as a}from"./assets/vendor-V50kqGp2.js";(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))s(e);new MutationObserver(e=>{for(const t of e)if(t.type==="childList")for(const i of t.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&s(i)}).observe(document,{childList:!0,subtree:!0});function r(e){const t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?t.credentials="include":e.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function s(e){if(e.ep)return;e.ep=!0;const t=r(e);fetch(e.href,t)}})();const f="59210194-88bffbed7db4a5f54907f1583",d="https://pixabay.com/api/";function m(n){const o=new URLSearchParams({key:f,q:n,image_type:"photo",orientation:"horizontal",safesearch:!0});return fetch(`${d}?${o}`).then(r=>{if(!r.ok)throw new Error(r.status);return r.json()})}const p=new u(".gallery a",{captionsData:"alt",captionDelay:250});function h(n){const o=document.querySelector(".gallery"),r=n.map(s=>`
        <li class="gallery-item">
          <a href="${s.largeImageURL}">
            <img
              src="${s.webformatURL}"
              alt="${s.tags}"
            />
          </a>
          <div class="image-info">
            <p>Likes: ${s.likes}</p>
            <p>Views: ${s.views}</p>
            <p>Comments: ${s.comments}</p>
            <p>Downloads: ${s.downloads}</p>
          </div>
        </li>
      `).join("");o.insertAdjacentHTML("beforeend",r),p.refresh()}const c=document.querySelector("#search-form"),y=document.querySelector(".gallery"),l=document.querySelector(".loader");c.addEventListener("submit",n=>{n.preventDefault();const o=n.currentTarget.elements.searchQuery.value.trim();if(o===""){a.warning({message:"Please enter a search term!",position:"topRight"});return}y.innerHTML="",l.classList.remove("is-hidden"),m(o).then(r=>{if(r.hits.length===0){a.error({message:"Sorry, there are no images matching your search query. Please try again!",position:"topRight"});return}h(r.hits)}).catch(r=>{a.error({message:"Something went wrong. Please try again!",position:"topRight"}),console.error(r)}).finally(()=>{l.classList.add("is-hidden")}),c.reset()});
//# sourceMappingURL=index.js.map
