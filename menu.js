function loadmenu(){
    document.getElementById("menubar").innerHTML =`
    
    <div id="codemenu">
        <div id="sosmed">
            ini icon sosmed
        </div>
        <div id="name-menu">
            <div id="name">
                <h3 id="myname">Robinson Ginting, S.S</h3>
            </div>
            <div id="menu">
                <div class="listmenu"><a href='index.html'><p class="clickmenu">Beranda</p></a></div>
                <div class="listmenu"><p class="clickmenu">LMS</p></div>
                <div class="listmenu"><a href='artikel.html'><p class="clickmenu">Artikel</p></a></div>
                <div class="listmenu"><p class="clickmenu">Galery</p></div>
                <div class="listmenu"><p class="clickmenu">Sign In</p></div>
            </div>
        </div>
    </div>
    `
    var openmenu = document.getElementById("openmenu");
    var closemenu =document.getElementById("closemenu");
    var menu = document.getElementById("menu");
    openmenu.addEventListener("click",function(){
        
        menu.style.display="block";
        openmenu.style.display="none";
        closemenu.style.display="block";

    });
    closemenu.addEventListener("click",function(){
        menu.style.display="none";
        closemenu.style.display="none";
        openmenu.style.display="block";
    });

    
}