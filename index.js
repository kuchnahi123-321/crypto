let changed=document.querySelector('.changed');
let encbtn=document.querySelector('.Enbtn');
let decbtn=document.querySelector('.Decbtn');
encbtn.addEventListener('click',()=>{
    let fn="";
    let pass=document.querySelector('.inputbox' ).value;
    for(let i=0;i<pass.length;i++)
    {
        let code=pass.charCodeAt(i);
        code=code+3;
        fn=fn+String.fromCharCode(code);
    }
    changed.innerHTML=fn;
});
decbtn.addEventListener('click',()=>{
    let fn="";
    let pass=document.querySelector('.changed').innerHTML;
    for(let i=0;i<pass.length;i++)
    {
        let code=pass.charCodeAt(i);
        code=code-3;
        fn=fn+String.fromCharCode(code);
    }
    changed.innerHTML=fn;
})
