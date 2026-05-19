import { createclient } from '@supabase/supabase-js'

const supabaseUrl = 'https://lyuovzuwjmbdiwvjqono.supabase.co'
const supabaseKey = 'sb_publishable_Cy-Chv3Ot5fAL94KbzLUpw_FgbrVCGP'
const supabase = createclient(supabaseUrl, supabaseKey)

async function obtenerEstudiantes() {
    const { data, error } = await supabase
       .from('Estudiantes')
       .select('*')

    if (error) {
        console.log('Error:', error)
    } else {
        console.log('Datos:', data)
    }
}

obtenerEstudiantes()