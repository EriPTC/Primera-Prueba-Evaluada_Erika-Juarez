/*
nombreEspecialidad,
isAvailable,
*/


import { schema, model } from "mongoose"

const especialidadSchema = new schema(
    {
        nombreEspecialidad: { type: String },
        isAvailable: { type: Boolean },
    },
    {
        timestamps: true,
        strict: false,
    }
)

export default model("especialidades", especialidadSchema)