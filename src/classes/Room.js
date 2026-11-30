export default class Room{
    #szobaszam
    #szobatipus
    #ferohely
    #ejszakaAr

    constructor(szobaszam, szobatipus, ferohely, ejszakaAr){
        this.setSzobaszam(szobaszam)
        this.setSzobatipus(szobatipus)
        this.setFerohely(ferohely)
        this.setEjszakaAr(ejszakaAr)

        this.setSzobaszam = this.setSzobaszam.bind(this)
        this.setSzobatipus = this.setSzobatipus.bind(this)
        this.setFerohely = this.setFerohely.bind(this)
        this.setEjszakaAr = this.setEjszakaAr.bind(this)

        this.getSzobaszam = this.getSzobaszam.bind(this)
        this.getSzobatipus = this.getSzobatipus.bind(this)
        this.getFerohely = this.getFerohely.bind(this)
        this.getEjszakaAr = this.getEjszakaAr.bind(this)


    }

    setSzobaszam(szobaszam){
        this.#szobaszam = szobaszam
    }

    setSzobatipus(szobatipus){
        this.#szobatipus = szobatipus
    }

    setFerohely(ferohely){
        this.#ferohely = ferohely
    }

    setEjszakaAr(ejszakaAr){
        this.#ejszakaAr = ejszakaAr
    }

    getSzobaszam(){
        return this.#szobaszam
    }

    getSzobatipus(){
        return this.#szobatipus
    }

    getFerohely(){
        return this.#ferohely
    }

    getEjszakaAr(){
        return this.#ejszakaAr
    }
}