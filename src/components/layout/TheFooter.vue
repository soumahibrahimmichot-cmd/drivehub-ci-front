<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { Mail, MapPin, Phone } from 'lucide-vue-next'

const { t } = useI18n()

const year = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="footer-inner">
      <div class="footer-grid">
        <div>
          <p class="footer-logo">DriveHub CI</p>
          <p class="footer-tagline">
            {{ t('footer.tagline') }}
          </p>
        </div>

        <div>
          <p class="t-label footer-col-title">{{ t('footer.navigation') }}</p>
          <nav class="footer-links">
            <RouterLink to="/vente">{{ t('footer.vente') }}</RouterLink>
            <RouterLink to="/location">{{ t('footer.location') }}</RouterLink>
            <RouterLink to="/a-propos">{{ t('footer.apropos') }}</RouterLink>
            <RouterLink to="/notre-politique">{{ t('footer.notrePolitique') }}</RouterLink>
            <RouterLink to="/contact">{{ t('footer.contact') }}</RouterLink>
          </nav>
        </div>

        <div>
          <p class="t-label footer-col-title">{{ t('footer.contactTitle') }}</p>
          <div class="footer-links">
            <a href="tel:+2250708123456" class="footer-contact-item">
              <Phone class="h-4 w-4" />
              +225 07 08 12 34 56
            </a>
            <a href="mailto:contact@drivehub-ci.com" class="footer-contact-item">
              <Mail class="h-4 w-4" />
              contact@drivehub-ci.com
            </a>
            <span class="footer-contact-item">
              <MapPin class="h-4 w-4" />
              {{ t('footer.address') }}
            </span>
          </div>
        </div>
      </div>

      <div class="footer-bottom">
        <p>&copy; {{ year }} DriveHub CI. {{ t('footer.copyright') }}</p>
        <nav class="footer-legal-links">
          <RouterLink to="/mentions-legales">{{ t('footer.mentionsLegales') }}</RouterLink>
          <RouterLink to="/politique-de-confidentialite">{{ t('footer.confidentialite') }}</RouterLink>
          <RouterLink to="/politique-de-cookies">{{ t('footer.cookies') }}</RouterLink>
        </nav>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: var(--color-primary-900);
  color: rgba(255, 255, 255, 0.6);
}
.footer-inner {
  max-width: 1440px;
  margin: 0 auto;
  padding: 4rem 1rem 2rem;
}
@media (min-width: 640px) {
  .footer-inner {
    padding-inline: 2rem;
  }
}

.footer-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2.5rem;
  padding-bottom: 2.5rem;
}
@media (min-width: 768px) {
  .footer-grid {
    grid-template-columns: 1.4fr 1fr 1fr;
    gap: 2rem;
  }
}

.footer-logo {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: var(--text-xl);
  color: white;
  margin-bottom: 0.75rem;
}
.footer-tagline {
  font-size: var(--text-sm);
  line-height: var(--leading-relaxed);
  max-width: 24rem;
}

.footer-col-title {
  color: rgba(255, 255, 255, 0.4);
  margin-bottom: 1rem;
}

.footer-links {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  font-size: var(--text-sm);
}
.footer-links a {
  color: rgba(255, 255, 255, 0.75);
  transition: color var(--transition-fast);
  width: fit-content;
}
.footer-links a:hover {
  color: white;
}

.footer-contact-item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: rgba(255, 255, 255, 0.75);
}

.footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding-top: 1.5rem;
  font-size: var(--text-xs);
  text-align: center;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
@media (min-width: 640px) {
  .footer-bottom {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
}

.footer-legal-links {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.5rem 1.25rem;
}
.footer-legal-links a {
  color: rgba(255, 255, 255, 0.55);
  transition: color var(--transition-fast);
}
.footer-legal-links a:hover {
  color: white;
}
</style>
