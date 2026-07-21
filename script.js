let run_button = document.querySelector('button')
let text_area = document.querySelector('textarea')
let voice_selector = document.querySelector('#selectlang')
let speed_selector = document.getElementById("speed_selector")
let speech = new SpeechSynthesisUtterance()


//this is for bilingual
// text_area.addEventListener('input',()=>{
//     if(/[\u0600-\u06FF]/.test(text_area.value)){
//         text_area.style.direction = 'rtl'
//         speech.lang = 'fa-IR'
//     }else{
//         text_area.style.direction = 'ltr'
//         speech.lang = 'en-US'
//     }
// })

//select language
let voices = []
window.speechSynthesis.onvoiceschanged = ()=>{
    voices = window.speechSynthesis.getVoices()
    speech.voice = voices[0]

    voices.forEach((voice,i) => (voice_selector.options[i] = new Option(voice.name,i)))
}
voice_selector.addEventListener('change',()=>{
    speech.voice = voices[voice_selector.value]
})

//change speed
speed_selector.addEventListener("change", () => {
    speech.rate = Number(speed_selector.value);
});

//run button
run_button.addEventListener('click',()=>{
    speech.text = text_area.value
    window.speechSynthesis.speak(speech)
})



