import { defineField, defineType } from "sanity";

const kinds = [
  { title: "Ficha", value: "listing" },
  { title: "Contenido", value: "content" },
  { title: "Noticia", value: "news" },
  { title: "Contacto general", value: "contact" },
];
const states = [
  { title: "Nueva", value: "new" },
  { title: "En revisión", value: "review" },
  { title: "Respondida", value: "answered" },
  { title: "Cerrada", value: "closed" },
];

export const businessInquiry = defineType({
  name: "businessInquiry",
  title: "Solicitudes y contacto",
  type: "document",
  liveEdit: true,
  fields: [
    defineField({
      name: "status",
      title: "Estado",
      type: "string",
      options: { list: states, layout: "radio" },
    }),
    defineField({
      name: "receivedAt",
      title: "Recibida",
      type: "datetime",
      readOnly: true,
    }),
    defineField({
      name: "kind",
      title: "Motivo",
      type: "string",
      options: { list: kinds },
      readOnly: true,
    }),
    defineField({
      name: "subject",
      title: "Asunto",
      type: "string",
      hidden: ({ value }) => !value,
      readOnly: true,
    }),
    defineField({
      name: "business",
      title: "Negocio",
      type: "string",
      hidden: ({ value }) => !value,
      readOnly: true,
    }),
    defineField({
      name: "area",
      title: "Colonia",
      type: "string",
      hidden: ({ value }) => !value,
      readOnly: true,
    }),
    defineField({
      name: "profile",
      title: "Sitio o redes",
      type: "string",
      hidden: ({ value }) => !value,
      readOnly: true,
    }),
    defineField({
      name: "message",
      title: "Mensaje",
      type: "text",
      readOnly: true,
    }),
    defineField({
      name: "name",
      title: "Contacto",
      type: "string",
      readOnly: true,
    }),
    defineField({
      name: "email",
      title: "Correo",
      type: "string",
      readOnly: true,
    }),
    defineField({
      name: "language",
      title: "Idioma",
      type: "string",
      readOnly: true,
    }),
    defineField({
      name: "newsletter",
      title: "Interés en el boletín",
      type: "boolean",
      hidden: ({ value }) => !value,
      readOnly: true,
    }),
  ],
  preview: {
    select: {
      business: "business",
      subject: "subject",
      status: "status",
      kind: "kind",
      date: "receivedAt",
    },
    prepare({ business, subject, status, kind, date }) {
      return {
        title: business || subject,
        subtitle: [
          states.find((s) => s.value === status)?.title,
          kinds.find((k) => k.value === kind)?.title,
          date &&
            new Date(date).toLocaleDateString("es-MX", {
              timeZone: "America/Mexico_City",
            }),
        ]
          .filter(Boolean)
          .join(" · "),
      };
    },
  },
});
