function ProjectCard(props){

    return(

        <div className="project-card">

            <h3>{props.title}</h3>

            <p>{props.description}</p>

            <p>
                <strong>Technologies :</strong> {props.tech}
            </p>

            <a
                href={props.link}
                className="btn"
                target="_blank"
            >
                Voir Projet
            </a>

        </div>

    );

}