window.onload=function(){
    let t=this.document.querySelector("table");
    let pagination=this.document.getElementById("pagination");

    let pagesize=10;
    let currentpage=1;
    let totalpages=Math.ceil((t.rows.length-1)/pagesize);

    function showpage(page)
    {
        if(page<1 || page>totalpages) return;

        currentpage=page;

        let start=(page-1)*pagesize+1;
        let end=start+pagesize;


        for(let i=1;i<t.rows.length;i++)
        {   
            t.rows[i].style.display=(i>=start && i<end) ? "" : "none";

        }

        pagination.innerHTML=`
            <button onclick="showpage(${currentpage-1})" ${currentpage == 1 ? 'disabled' : ''}><-</button>
            page ${currentpage} / ${totalpages}
            <button onclick="showpage(${currentpage+1})" ${currentpage == totalpages ? 'disabled' : ''}>-></button>
        `;
        


    }

    window.showpage=showpage;
    showpage(1);
}