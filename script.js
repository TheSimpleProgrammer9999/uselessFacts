var fact;
var fact2;

function button1click() {
    document.getElementById("button1").disabled = true;
    window.open("optionOne.html", '_blank').focus();
}
function button2click() {
    document.getElementById("button2").disabled = true;
    window.open("optionTwo.html", '_blank').focus();
}

function getVal1() {
    const dropDown1 = document.getElementById("fruits").value;
    if (dropDown1 == "orng" || dropDown1 == "appl" || dropDown1 == "wtmn") {
        if (dropDown1 == "orng") {
            fact = "Did you know...that orange juice is made out of orange?!!!!!!";
        }
        if (dropDown1 == "appl") {
            fact = "Did you know...that apple juice doesn't contain an atomic bomb?!!!!!";
        }
        if (dropDown1 == "wtmn") {
            fact = "Did you know...that watermelons exist?!!!";
        }
    }
    if (dropDown1 == "bana" || dropDown1 == "avcd") {
        if (dropDown1 == "bana") {
            fact = "Did you know...that bananas can be made into banana smoothie?!!!";
        }
        if (dropDown1 == "avcd") {
            fact = "Did you know...that avocados are not anti-tank weapons??!!!!";
        }
    }
    if (dropDown1 == "prsm") {
        fact = "Did you know...that persimons are not dropped from F-22 Raptors??!!!!!";
    }
    if (dropDown1 == "mndr") {
        fact = "Did you know...that eating a mandarin does not trigger a German invasion of Britain??!!!!!!!!!!";
    }
    document.getElementById("fact").innerHTML = fact;
}
function getVal2() {
    const dropDown2 = document.getElementById("countries").value;
    if (dropDown2 == "usa") {
        fact2 = "Did you know...that the US does NOT have avocado cars???!!!!";
    }
    if (dropDown2 == "chna") {
        fact2 = "Did you know...that China is called China because it is spelled C-H-I-N-A???!!!!";
    }
    if (dropDown2 == "russ") {
        fact2 = "Did you know...that Russia's Tupolev Tu-160 and Sukhoi Su-35s contain atoms??!!!";
    }
    if (dropDown2 == "uk") {
        fact2 = "Did you know...that Great Britain is a kingdom, not a republic????!!!!!!!!";
    }
    if (dropDown2 == "grmn") {
        fact2 = "Did you know...that German people speak German??!!!";
    }
    if (dropDown2 == "jpan") {
        fact2 = "Did you know...that Japanese food contains sushi??!!!!!";
    }
    if (dropDown2 == "itly") {
        fact2 = "Did you know...that Italians are Italians because they are Italians??!!!!!!!!!!";
    }
    document.getElementById("fact2").innerHTML = fact2;
}