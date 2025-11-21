//ACA estan todos los CONTACTOS para CHATEAR 📋
const contacts = [
    {
        id: 1,
        user_id: 1,
        name: "Nicolas",
        profile_picture: "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/ae6a63227544545.6841b9fe1b2e0.png",
        last_connection: "hoy 14:50",
        is_connected: false,
        messages: [
            {
                id: 1,
                content: "Hola bro, que tal?",
                author_id: 1,
                author_name:"Nicolas",
                create_at : "Hoy",
                status: "Visto"
            },
            {
                id: 2,
                content: "Cuando nos jutamos con los pibes?",
                author_id: 1,
                author_name:"Nicolas",
                create_at : "Hoy",
                status: "Visto"
            }
        ]
    },
    {
        id: 2,
        user_id: 2,
        name: "Kevin",
        profile_picture: "https://i1.sndcdn.com/artworks-7gns4WypX8hNs0pJ-XzhyDw-t500x500.jpg",
        last_connection: "hoy 20:50",
        is_connected: false,
        messages: [

        ]
    },
    {
        id: 3,
        user_id: 3,
        name: "Diego",
        profile_picture: "https://i.pinimg.com/564x/4d/26/a3/4d26a3a6d09ccd019ac3b577a4063041.jpg",
        last_connection: "Conectado",
        is_connected: false,
        messages: [
            {
                id: 1,
                content: "Tengo nuevo cel, me agendas?",
                author_id: 3,
                author_name:"Diego",
                create_at : "Hoy",
                status: "Visto"
            }
        ]
    }
]

export default contacts