# Panel de Difusión WhatsApp — San Luis Busca

## Qué es esto
- `public/index.html` → el panel (subís el Excel, escribís la promo, apretás enviar)
- `api/send.js` → el backend que manda cada mensaje real a la API de WhatsApp (Meta)

## Antes de subir: datos que necesitás a mano
- Tu **Access Token** de Meta (el que generaste en developers.facebook.com)
- Tu **Phone Number ID** (el que copiaste al lado del número de prueba/real)

## Pasos para publicarlo

### 1. Subir el código a GitHub
1. Entrá a github.com y creá un repositorio nuevo (ej: `panel-difusion-whatsapp`)
2. Subí todos los archivos de esta carpeta a ese repositorio (podés arrastrar los archivos
   directo en la web de GitHub con "Add file" → "Upload files", no hace falta usar comandos)

### 2. Importar el proyecto en Vercel
1. En vercel.com, click en **"Add New"** → **"Project"**
2. Elegí **"Import Git Repository"** y seleccioná el repo que acabás de crear
3. Dejá la configuración por defecto (Vercel detecta solo la carpeta `api/` y `public/`)
4. **Antes de hacer deploy**, andá a la sección **"Environment Variables"** y agregá:
   - `WHATSAPP_TOKEN` → tu Access Token de Meta
   - `WHATSAPP_PHONE_ID` → tu Phone Number ID
5. Click en **"Deploy"**

### 3. Probar
1. Abrí la URL que te da Vercel (algo como `panel-difusion-whatsapp.vercel.app`)
2. Subí un Excel de prueba con columnas: `nombre`, `telefono`, `comercio`
3. Escribí el nombre EXACTO de una plantilla ya aprobada por Meta en el campo correspondiente
4. Apretá enviar y confirmá que llegue el mensaje

## Importante — plantillas
Para mandar mensajes de marketing, la plantilla tiene que existir y estar **aprobada por Meta**
de antemano (se crea desde Meta Business Manager → WhatsApp Manager → Plantillas de mensajes).
El nombre que pongas en el panel tiene que coincidir exactamente con el nombre de esa plantilla.

## Actualizar el token
El token que generaste desde "Pruébalo" dura 24 horas. Para producción hay que generar un
**token permanente** (System User en Business Manager) y reemplazar la variable de entorno
`WHATSAPP_TOKEN` en Vercel cuando eso esté listo.
