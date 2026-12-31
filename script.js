//your JS code here. If required.
const inputText=document.getElementById("text");
const delayedText=document.getElementById("delay");
const btn = document.getElementById("btn");
const output = document.getElementById("output");

function wait(ms){
	return new Promise((resolve)=>setTimeout(resolve,ms));
}
btn.addEventListener("click",async()=>{
	const message=inputText.value;
	const delayValue=Number(delayedText.value);
	await new Promise((resolve) => setTimeout(resolve, delayValue));
    output.textContent = message;
});