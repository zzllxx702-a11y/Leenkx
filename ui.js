export function card(title, description=''){
 const el=document.createElement('section');el.className='card';
 const h=document.createElement('h2');h.textContent=title;el.append(h);
 if(description){const p=document.createElement('p');p.textContent=description;el.append(p)}
 return el;
}
export function field(parent,label,tag='textarea',placeholder=''){
 const wrap=document.createElement('div');wrap.className='field';
 const l=document.createElement('label');l.textContent=label;
 const input=document.createElement(tag);input.placeholder=placeholder;
 wrap.append(l,input);parent.append(wrap);return input;
}
export function button(parent,label,fn,primary=false){
 const b=document.createElement('button');b.className='btn'+(primary?' primary':'');b.textContent=label;b.addEventListener('click',fn);parent.append(b);return b;
}
export function output(parent,text=''){
 const o=document.createElement('div');o.className='output';o.textContent=text;parent.append(o);return o;
}
export function notice(parent,text){
 const n=document.createElement('div');n.className='notice';n.textContent=text;parent.append(n);
}
