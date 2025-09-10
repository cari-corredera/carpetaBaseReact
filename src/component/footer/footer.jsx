import style from "./Footer.module.css"

const Footer = () => {
    return(
        <div className= {style.contenedorFooter}>
            <p> Dirección </p>
            <p> Contacto </p>
            <p> Mail </p>
        </div>
    )
}

export default Footer;