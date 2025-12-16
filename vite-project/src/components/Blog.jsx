import logo from "../assets/react.svg"
function Blog() {
    return (<>
        <header className="header">
            <h1 className="header_titiulo">Joshua Nivar</h1>
            <img className="spin" src={logo} alt="logo" width="100"></img>
        </header >
        <hr></hr>

        <div className="container_title">
            <h2 className="title_two">Sobre mí</h2>
        </div>
        <div className="description">
            <p>Mi nombre es Joshua Nivar y tengo 25 anios de edad. Soy estudiante de informática y en este sitio web
                estaré creando mi portafolio para entrar en este maravilloso mundo de la programación y conseguir mi
                primer empleo como junior.</p>
            <p>Actualmente, trabajo en un repuesto de vehículos, por lo que he tenido algunas ideas para desarrollar
                aplicaciones web relacionadas con mi entorno de trabajo. A menudo me encuentro con problemas para
                encontrar las referencias originales de todo tipo de piezas, que son difíciles de encontrar en línea,
                por lo que estaré creando algunos catálogos en línea que proporcionen esa información.</p>
        </div>
        <div className="skills_container">
            <h2>Habilidades</h2>
            <p>Tengo conocimientos básicos en: React, Javascript, Node, MySql, Docker y c#.
                En este espacio publicaré proyectos relacionados a mis habilidades como desarrollador
            </p>
        </div>
    </>)
}

export default Blog;