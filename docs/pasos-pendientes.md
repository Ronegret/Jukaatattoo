# Pasos pendientes

La web ya está publicada en Vercel. Faltan tres cosas que solo pueden hacer Rodrigo o Jukaa.

## 1. ~~Rodrigo: apuntar el dominio a la web nueva~~ Hecho

Hecho: `jukaatattoo` es ahora un CNAME a `cname.vercel-dns.com` y la web nueva responde con HTTPS.

`jukaatattoo.rodd.es` todavía apunta a la web vieja de Hostinger. Para cambiarlo:

1. Entra en Hostinger → Dominios → **rodd.es** → DNS / Nameservers.
2. Borra los dos registros **A** de `jukaatattoo` (los que apuntan a 92.113.x.x).
3. Añade un registro **CNAME**:
   - Nombre: `jukaatattoo`
   - Apunta a: `cname.vercel-dns.com`
   - TTL: el que venga por defecto.
4. Espera entre unos minutos y una hora. Vercel pone el certificado HTTPS solo.

Es el mismo paso que ya se hizo con `mariani.rodd.es` e `isa.rodd.es`.

## 2. Jukaa: conectar Instagram (una sola vez, 3 minutos)

1. En la app de Instagram: Configuración → **Tipo de cuenta y herramientas** → **Cambiar a cuenta profesional** → Creador. Es gratis y se puede deshacer. Si ya es profesional, sáltate este paso.
2. Entra en **behold.so**, crea una cuenta gratis y pulsa **Connect Instagram**. Inicia sesión en Instagram y acepta los permisos. Nadie más ve tu contraseña.
3. Crea un feed de tipo **JSON** y copia su dirección. Es algo como `https://feeds.behold.so/XXXX`.
4. Mándasela a Rodrigo.

## 3. Rodrigo: activar la actualización diaria

Con la dirección del feed, en una terminal dentro de la carpeta del proyecto:

```powershell
gh secret set BEHOLD_FEED_URL --repo Ronegret/Jukaatattoo
```

Pega la dirección cuando la pida. Después, en GitHub → Actions → **instagram-sync** → **Run workflow**, para probarla en el momento. A partir de ahí se actualiza sola una vez al día.

### Ocultar una publicación

Si sale algo que no debería estar en la web (una foto personal o la cara de un menor), añade su enlace a `data/instagram-ocultar.txt`, una por línea. La próxima actualización ya no lo mostrará.

## 4. Datos que conviene confirmar con Jukaa

- El número de WhatsApp: +56 9 3085 1709, sacado de la web vieja. Prueba a mandarte un mensaje desde el cotizador.
- La zona del cuerpo de cada obra de la galería. Se dedujo mirando las fotos; la más dudosa es la de Broly (n.º 19).
- Las obras 27 a 39 se sacaron de su Instagram el 5 de diciembre de 2026. Confirmar que le parecen bien y la zona de cada una; la más dudosa es la n.º 33 (Fullmetal Alchemist, «brazo completo»).
- Si quiere publicar la dirección exacta, el horario o el abono. Ahora la web dice «te lo paso por WhatsApp».
- La sección «Quién es Jukaa» (diciembre de 2026) sale de sus publicaciones de Instagram. Conviene que Jukaa confirme:
  - la segunda categoría de su doble primer lugar en Maipú Terror 2024;
  - el nombre de la expo de abril de 2025 y de la de Coronel (diciembre de 2025) donde fue jurado;
  - que está de acuerdo con nombrar a su hijo Benja (@benjatatuajes) y con las fotos de img/jukaa/ (la foto con Benja no se usó).
