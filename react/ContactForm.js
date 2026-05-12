function ContactForm(){

    return(

        <form>

            <input
                type="text"
                placeholder="Votre Nom"
                required
            />

            <input
                type="email"
                placeholder="Votre Email"
                required
            />

            <textarea
                rows="6"
                placeholder="Votre Message">
            </textarea>

            <button type="submit">

                Envoyer

            </button>

        </form>

    );

}