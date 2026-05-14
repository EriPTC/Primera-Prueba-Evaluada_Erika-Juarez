/*
nombreMateria,
maestro_id,
isAvailable,
*/

import { schema, model } from "mongoose"

const materiaSchema = new schema(
    {
        nombreMateria: { type: String },
        maestro_id: { type: String },
        isAvailable: { type: Boolean },
    },
    {
        timestamps: true,
        strict: false,
    }
)

export default model("materias", materiaSchema)