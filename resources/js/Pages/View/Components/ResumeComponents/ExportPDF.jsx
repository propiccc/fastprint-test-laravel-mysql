import React from "react";
import {
  Page,
  Text,
  View,
  Document,
  StyleSheet,
} from "@react-pdf/renderer";

const styles = StyleSheet.create({
  page: {
    paddingTop: 40,
    paddingBottom: 26,
    paddingLeft: 32,
    paddingRight: 32,
    fontFamily: "Times-Roman",
    fontSize: 12,
    color: "#000",
  },

  name: {
    fontSize: 26,
    fontWeight: 700,
    marginBottom: 6,
  },

  contact: {
    fontSize: 11,
    marginBottom: 4,
  },

  sectionTitle: {
    fontSize: 14,
    fontWeight: 600,
    borderBottom: "2px solid #000",
    paddingBottom: 4,
    marginTop: 14,
    marginBottom: 10,
  },

  paragraph: {
    fontSize: 12,
    textAlign: "justify",
    marginBottom: 3,
    marginTop:10,
    lineHeight: 1.4,
  },

  item: {
    marginBottom: 3,
  },

  itemHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  itemTitle: {
    fontSize: 12,
    fontWeight: 600,
  },

  itemMeta: {
    fontSize: 11,
    color: "#555",
  },

  itemSubtitle: {
    fontSize: 12,
    fontStyle: "italic",
    color: "#555",
    marginBottom: 4,
  },

  bulletList: {
    marginTop: 2,
  },

  bulletItem: {
    flexDirection: "row",
    marginBottom: 3,
    paddingLeft: 0,
  },

  bulletIcon: {
    marginRight: 4,
  },

  skillItem: {
    fontSize: 12,
    marginBottom: 3,
  },
});

const ExportPDF = ({ resumeData }) => {
  if (!resumeData) return null;

  const {
    personal = {},
    experience = [],
    education = [],
    organization = [],
    skills = [],
  } = resumeData;

  const splitBullets = (text) =>
    text ? text.split("\n").filter((x) => x.trim()) : [];

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.name}>{(personal.name || "").toUpperCase()}</Text>

        {/* Contact */}
        <Text style={styles.contact}>
          {[personal.phone, personal.email, personal.linkedin, personal.portfolio]
            .filter(Boolean)
            .join(" | ")}
        </Text>

        {personal.address && (
          <Text style={styles.contact}>{personal.address}</Text>
        )}

        {/* Description */}
        {personal.description && (
          <Text style={styles.paragraph}>{personal.description}</Text>
        )}

        {experience.length > 0 && (
          <View>
            <Text style={styles.sectionTitle}>WORK EXPERIENCE</Text>

            {experience.map((exp) => (
              <View key={exp.id} style={styles.item}>
                <View style={styles.itemHeader}>
                  <Text style={styles.itemTitle}>{exp.company}</Text>
                  <Text style={styles.itemMeta}>
                    {exp.startDate} – {exp.endDate || "Present"}
                  </Text>
                </View>

                {exp.role && (
                  <Text style={styles.itemSubtitle}>{exp.role}</Text>
                )}

                {exp.description && (
                  <View style={styles.bulletList}>
                    {splitBullets(exp.description).map((b, i) => (
                      <View key={i} style={styles.bulletItem}>
                        <Text style={styles.bulletIcon}>•</Text>
                        <Text>{b.replace(/^[-•]\s*/, "")}</Text>
                      </View>
                    ))}
                  </View>
                )}
              </View>
            ))}
          </View>
        )}

        {organization.length > 0 && (
          <View>
            <Text style={styles.sectionTitle}>ORGANIZATION EXPERIENCE</Text>

            {organization.map((org) => (
              <View key={org.id} style={styles.item}>
                <View style={styles.itemHeader}>
                  <Text style={styles.itemTitle}>{org.position}</Text>
                  <Text style={styles.itemMeta}>
                    {org.startDate} – {org.endDate || "Present"}
                  </Text>
                </View>

                {org.organization && (
                  <Text style={styles.itemSubtitle}>{org.organization}</Text>
                )}

                {org.description && (
                  <View style={styles.bulletList}>
                    {splitBullets(org.description).map((b, i) => (
                      <View key={i} style={styles.bulletItem}>
                        <Text style={styles.bulletIcon}>•</Text>
                        <Text>{b.replace(/^[-•]\s*/, "")}</Text>
                      </View>
                    ))}
                  </View>
                )}
              </View>
            ))}
          </View>
        )}

        {education.length > 0 && (
          <View>
            <Text style={styles.sectionTitle}>EDUCATION</Text>

            {education.map((edu) => (
              <View key={edu.id} style={styles.item}>
                <View style={styles.itemHeader}>
                  <Text style={styles.itemTitle}>{edu.institution}</Text>
                  <Text style={styles.itemMeta}>{edu.year}</Text>
                </View>

                {(edu.degree || edu.department || edu.gpa) && (
                  <Text style={[styles.itemSubtitle, { fontStyle: "italic" }]}>
                    {[edu.degree, edu.department, edu.gpa && `GPA: ${edu.gpa}`]
                      .filter(Boolean)
                      .join(", ")}
                  </Text>
                )}
              </View>
            ))}
          </View>
        )}

        {skills.length > 0 && (
          <View>
            <Text style={styles.sectionTitle}>SKILLS</Text>

            {skills.map((skill) => (
              <Text key={skill.id} style={styles.skillItem}>
                <Text style={{ fontWeight: 600 }}>{skill.category}</Text>
                {skill.detail && <Text>: {skill.detail}</Text>}
                {skill.year && <Text> ({skill.year})</Text>}
              </Text>
            ))}
          </View>
        )}
      </Page>
    </Document>
  );
};

export default ExportPDF;