function calc(){

    const type = document.getElementById("type").value

    if(type === "SET"){
        calcSet();
    }else{
        calcMulti()
    }

}

function calcSet() {

    const rhGood =
        Number(document.getElementById("rhGood").value);

    const rhNg =
        Number(document.getElementById("rhNg").value);

    const rhWeight =
        Number(document.getElementById("rhWeight").value);

    const lhGood =
        Number(document.getElementById("lhGood").value);

    const lhNg =
        Number(document.getElementById("lhNg").value);

    const lhWeight =
        Number(document.getElementById("lhWeight").value);

    const spool =
        Number(document.getElementById("setSpool").value);

    const dango =
        Number(document.getElementById("dango").value);

    const prepare =
        Number(document.getElementById("prepare").value);

    const addWeight =
        Number(document.getElementById("addWeight").value);

    const rhUse =
        (rhGood + rhNg)
        *
        (rhWeight + spool / 2)
        / 1000;

    const lhUse =
        (lhGood + lhNg)
        *
        (lhWeight + spool / 2)
        / 1000;

    const usage =
        rhUse + lhUse;

    const remain =
        prepare
        +
        addWeight
        -
        (
            dango
            +
            usage
        );

    document.getElementById("usageResult").innerText =
        "使用量：" + usage.toFixed(2) + "kg";

    document.getElementById("remainResult").innerText =
        "残材料：" + remain.toFixed(2) + "kg";

}


function calcMulti() {

    const good =
        Number(document.getElementById("multiGood").value);

    const ng =
        Number(document.getElementById("multiNg").value);

    const weight =
        Number(document.getElementById("multiWeight").value);

    const spool =
        Number(document.getElementById("multiSpool").value);

    const cavity =
        Number(document.getElementById("cavity").value);

    const dango =
        Number(document.getElementById("dango").value);

    const prepare =
        Number(document.getElementById("prepare").value);

    const addWeight =
        Number(document.getElementById("addWeight").value);

    const usage =
        (good + ng)
        *
        (
            (weight + spool)
            / cavity
        )
        / 1000;

    const remain =
        prepare
        +
        addWeight
        -
        (
            dango
            +
            usage
        );

    document.getElementById("usageResult").innerText =
        "使用量：" + usage.toFixed(2) + "kg";

    document.getElementById("remainResult").innerText =
        "残材料：" + remain.toFixed(2) + "kg";

}


function changeType(){

    const type = document.getElementById("type").value;

    if (type ==="SET"){
        document.getElementById("setArea").style.display="block";
        document.getElementById("multiArea").style.display="none";
    }else{
        document.getElementById("setArea").style.display="none";
        document.getElementById("multiArea").style.display="block";
    }

    window.onload=function(){
        changeType();
    }
}

function clearForm() {

    if (!confirm("入力内容をクリアしますか？")) {
        return;
    }

    document.getElementById("dango").value = "";
    document.getElementById("prepare").value = "";
    document.getElementById("addWeight").value = "";

    document.getElementById("rhGood").value = "";
    document.getElementById("rhNg").value = "";
    document.getElementById("rhWeight").value = "";

    document.getElementById("lhGood").value = "";
    document.getElementById("lhNg").value = "";
    document.getElementById("lhWeight").value = "";

    document.getElementById("setSpool").value = "";

    document.getElementById("multiGood").value = "";
    document.getElementById("multiNg").value = "";
    document.getElementById("multiWeight").value = "";
    document.getElementById("multiSpool").value = "";
    document.getElementById("cavity").value = "";

    document.getElementById("usageResult").innerText =
        "使用量：0kg";

    document.getElementById("remainResult").innerText =
        "残材料：0kg";


    document.getElementById("dango").focus();
}
