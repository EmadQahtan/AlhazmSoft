const menu=document.querySelector('.menu'),nav=document.querySelector('nav')
function toggle(open){
  menu.setAttribute('aria-expanded',String(open))
  nav.classList.toggle('open',open)
}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
document.addEventListener('click',event=>{if(!menu.contains(event.target)) toggle(false)})
document.addEventListener('keydown',event=>{if(event.key==='Escape') toggle(false)})
const gallery=document.querySelector('dialog')
if(gallery){
  const images=[...document.querySelectorAll('.shot img')]
  let current=0
  function show(index){
    current=(index+images.length)%images.length
    const image=images[current]
    gallery.querySelector('img').src=image.src
    gallery.querySelector('img').alt=image.alt
    gallery.querySelector('strong').textContent=image.alt
  }
  images.forEach((image,index)=>image.closest('button').onclick=()=>{
    show(index)
    gallery.showModal()
  })
  const [close,previous,next]=gallery.querySelectorAll('button')
  close.onclick=()=>gallery.close()
  previous.onclick=()=>show(current-1)
  next.onclick=()=>show(current+1)
  gallery.onkeydown=e=>{
    if(e.key==='ArrowLeft') next.click()
    if(e.key==='ArrowRight') previous.click()
  }
}
const output=document.querySelector('output')
if(output){
  const fields=[...document.querySelectorAll('input')], link=output.nextElementSibling
  function calculate(){
    const [android,windows]=fields.map(input=>input.valueAsNumber)
    const count=android+windows
    for(const input of fields)input.setAttribute('aria-invalid',String(!Number.isSafeInteger(input.valueAsNumber)||input.valueAsNumber<0))
    const valid=fields.every(input=>input.getAttribute('aria-invalid')==='false')&&count>0&&Number.isSafeInteger(count*200)
    link.setAttribute('aria-disabled',String(!valid))
    if(!valid){
      output.textContent=count===0?'اختر جهازًا واحدًا على الأقل':'أدخل عددًا صحيحًا صالحًا لكل منصة'
      link.removeAttribute('href')
      return
    }
    const amount=(count*200).toLocaleString('en-US')+' ريال سعودي'
    output.textContent='الإجمالي السنوي '+amount
    link.href='https://wa.me/966531978510?text='+encodeURIComponent('أرغب بالاشتراك في حصر لمدة سنة. عدد أجهزة أندرويد '+android+'، وعدد أجهزة ويندوز '+windows+'، بإجمالي '+amount)
  }
  fields.forEach(input=>input.oninput=calculate)
  calculate()
}
