import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, MessageCircle } from "lucide-react";
import { Button } from "@/ui/button";
import { base44 } from "@/api/base44Client";

const DEFAULT_CONTACTS = [
  { id: "d1", name: "Nita Lokasari, S.Pd.", role: "Kepala Sekolah", phone: "0877-1126-0988", whatsapp: "6208771126098" },
  { id: "d2", name: "Andi Setiawan, SE.", role: "Guru", phone: "0858-9117-1301", whatsapp: "6208589117131" },
];

const DEFAULT_ADDRESS = "Desa Laladon, Kec. Ciomas, Kab. Bogor, Jawa Barat";

export default function ContactFooter() {
  const [contacts, setContacts] = useState(DEFAULT_CONTACTS);
  const [address, setAddress] = useState(DEFAULT_ADDRESS);

  useEffect(() => {
    base44.entities.Contact.filter({ is_active: true }, "order").then((data) => {
      if (data.length > 0) setContacts(data);
    }).catch(() => {});

    base44.entities.SchoolProfile.list().then((data) => {
      if (data.length > 0 && data[0].address) setAddress(data[0].address);
    }).catch(() => {});
  }, []);

  return (
    <footer id="kontak" className="relative overflow-hidden">
      <div className="bg-primary text-primary-foreground py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <p className="text-sm font-semibold text-primary-foreground/70 uppercase tracking-widest mb-3">Hubungi Kami</p>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold mb-4">Mari Bergabung Bersama Kami</h2>
            <p className="text-primary-foreground/70 leading-relaxed">
              Hubungi kami untuk informasi pendaftaran dan konsultasi seputar pendidikan anak usia dini.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            {contacts.map((contact, i) => (
              <motion.div
                key={contact.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-primary-foreground/10 backdrop-blur-sm rounded-2xl p-6 border border-primary-foreground/10"
              >
                <h3 className="font-heading font-bold text-xl mb-1">{contact.name}</h3>
                <p className="text-sm text-primary-foreground/60 mb-4">{contact.role}</p>
                <div className="flex flex-col gap-2">
                  <a
                    href={`tel:${contact.phone?.replace(/-/g, "")}`}
                    className="flex items-center gap-2 text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    {contact.phone}
                  </a>
                  {contact.whatsapp && (
                    <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className="inline-flex">
                      <Button size="sm" className="bg-primary-foreground/20 hover:bg-primary-foreground/30 text-primary-foreground rounded-full gap-2 mt-2">
                        <MessageCircle className="w-4 h-4" />
                        WhatsApp
                      </Button>
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex items-center justify-center gap-2 mt-12 text-primary-foreground/60 text-sm"
          >
            <MapPin className="w-4 h-4 flex-shrink-0" />
            <span>{address}</span>
          </motion.div>
        </div>
      </div>

      <div className="bg-foreground py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-background/60">
            <img
              src="https://media.base44.com/images/public/6a01c08714b19d33b0818818/0c45cbc6d_IMG-20260511-WA0049.jpg"
              alt="Logo"
              className="w-7 h-7 rounded-full object-cover"
            />
            <span className="text-sm font-medium text-background/80">PAUD Taman Belajar Sawah Baru</span>
          </div>
          <p className="text-xs text-background/40">© {new Date().getFullYear()} Semua hak cipta dilindungi.</p>
        </div>
      </div>
    </footer>
  );
}