const projects = [

    {
        title:"Celinia Bijoux",

        description:
        "Mini site web statique moderne dédié à la présentation de bijoux avec un design élégant et une navigation fluide.",

        tech:"HTML • CSS • JavaScript",

        link:"https://maitbaabdella9766-pixel.github.io/celinia-bijoux"
    },

    {
        title:"Dark Forest",

        description:
        "Jeu 2D développé en C++ utilisant la programmation orientée objet avec gestion des obstacles, collisions et chronomètre.",

        tech:"C++ • POO • SFML",

        link:"https://maitbaabdella9766-pixel.github.io/dark-forest-demo"
    }

];

const projectsRoot = ReactDOM.createRoot(

    document.getElementById("projects-root")

);

projectsRoot.render(

    <div className="projects-container">

        {

            projects.map((project,index)=>(

                <ProjectCard
                    key={index}
                    title={project.title}
                    description={project.description}
                    tech={project.tech}
                    link={project.link}
                />

            ))

        }

    </div>

);

const contactRoot = ReactDOM.createRoot(

    document.getElementById("contact-root")

);

contactRoot.render(<ContactForm />);