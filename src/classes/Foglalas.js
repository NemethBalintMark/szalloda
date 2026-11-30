export default class Foglalas{
    #foglalasAzonosito
    #nev
    #szobaszam
    #erkezesDatuma
    #tavozasDatuma
    #vendegekSzama

    constructor(foglalasAzonosito, nev, szobaszam, erkezesDatuma, tavozasDatuma, vendegekSzama){
        this.setFoglalasAzonosito(foglalasAzonosito)
    this.setNev(nev)
    this.setSzobaszam(szobaszam)
    this.setErkezesDatuma(erkezesDatuma)
    this.setTavozasDatuma(tavozasDatuma)
    this.setVendegekSzama(vendegekSzama)


        this.setFoglalasAzonosito = this.setFoglalasAzonosito.bind(this)
        this.setNev = this.setNev.bind(this)
        this.setSzobaszam = this.setSzobaszam.bind(this)
        this.setErkezesDatuma = this.setErkezesDatuma.bind(this)
        this.setTavozasDatuma = this.setTavozasDatuma.bind(this)
        this.setVendegekSzama = this.setVendegekSzama.bind(this)

        this.getFoglalasAzonosito = this.getFoglalasAzonosito.bind(this)
        this.getNev = this.getNev.bind(this)
        this.getSzobaszam = this.getSzobaszam.bind(this)
        this.getErkezesDatuma = this.getErkezesDatuma.bind(this)
        this.getTavozasDatuma = this.getTavozasDatuma.bind(this)
        this.getVendegekSzama = this.getVendegekSzama.bind(this)


    }

    setFoglalasAzonosito(foglalasAzonosito){
        this.#foglalasAzonosito = foglalasAzonosito
    }

    setNev(nev){
        this.#nev = nev
    }

    setSzobaszam(szobaszam){
        this.#szobaszam = szobaszam
    }



    setErkezesDatuma(erkezesDatuma){
        this.#erkezesDatuma = erkezesDatuma
    }

    setTavozasDatuma(tavozasDatuma){
        this.#tavozasDatuma = tavozasDatuma
    }

    setVendegekSzama(vendegekSzama){
        this.#vendegekSzama = vendegekSzama
    }

    getFoglalasAzonosito(){
        return this.#foglalasAzonosito
    }

    getNev(){
        return this.#nev
    }

    getSzobaszam(){
        return this.#szobaszam
    }

    getErkezesDatuma(){
        return this.#erkezesDatuma
    }

    getTavozasDatuma(){
        return this.#tavozasDatuma
    }

    getVendegekSzama(){
        return this.#vendegekSzama
    }
}