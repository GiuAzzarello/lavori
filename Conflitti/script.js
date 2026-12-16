
var dati;
var grafico;

var richiesta = new XMLHttpRequest();

richiesta.open("GET", "dati.json", true);

richiesta.onload = function() {

    dati = JSON.parse(richiesta.responseText);

    mostraDati();

};

richiesta.send();

document.getElementById("mostra").onclick = function() {
    mostraDati();
};

function mostraDati() {

    var paese = document.getElementById("paese").value;
    var target = document.getElementById("target").value;

    var datiScelti;

    if (target == "Tutti") {

        datiScelti = dati.paesi[paese];

    } else {

        if (paese == "Italia") {

            datiScelti = dati.target_italia[target];

        } else {

            datiScelti = dati.paesi[paese];

            document.getElementById("avviso").innerHTML =
            "I gruppi selezionati sono disponibili solo per l'Italia.";

        }

    }

    var tabella = document.getElementById("tabella");

    tabella.innerHTML = "";

    var anni = [];
    var stipendi = [];
    var alimentari = [];
    var affitti = [];
    var trasporti = [];

    for (var i = 0; i < datiScelti.length; i++) {

        tabella.innerHTML +=
            "<tr>" +
            "<td>" + datiScelti[i].anno + "</td>" +
            "<td>" + datiScelti[i].stipendio_medio + " €</td>" +
            "<td>" + datiScelti[i].alimentari + " €</td>" +
            "<td>" + datiScelti[i].affitto + " €</td>" +
            "<td>" + datiScelti[i].trasporti + " €</td>" +
            "</tr>";

        anni.push(datiScelti[i].anno);
        stipendi.push(datiScelti[i].stipendio_medio);
        alimentari.push(datiScelti[i].alimentari);
        affitti.push(datiScelti[i].affitto);
        trasporti.push(datiScelti[i].trasporti);

    }

    creaGrafico(anni, stipendi, alimentari, affitti, trasporti);

}

function creaGrafico(anni, stipendi, alimentari, affitti, trasporti) {

    if (grafico) {
        grafico.destroy();
    }

    grafico = new Chart(document.getElementById("grafico"), {

        type: "line",

        data: {

            labels: anni,

            datasets: [

                {
                    label: "Stipendio medio",
                    data: stipendi
                },

                {
                    label: "Alimentari",
                    data: alimentari
                },

                {
                    label: "Affitto",
                    data: affitti
                },

                {
                    label: "Trasporti",
                    data: trasporti
                }

            ]

        }

    });

}
