---
layout: default
---

## About this portfolio

Ethical hacking portfolio — lab writeups, manuals, and web security research by **Alex Mortel**, penetration tester based in Parañaque, Philippines.

---

## Featured writeup

{% assign featured = site.posts | sort: "date" | reverse | first %}
{% if featured %}
> ### {{ featured.title | escape }}
>
> {{ featured.description | default: featured.excerpt | strip_html | strip | escape }}
>
> **[Read the featured writeup →]({{ featured.manual_url | default: featured.url | relative_url }})**
{% if featured.topics %}
*Topics: {{ featured.topics | escape }}*
{% endif %}
{% else %}
> ### Statica — AI Secret Masking Bypass
>
> A WebVerse Pro lab on AI security. The target token is hidden by a format-based output filter, so asking the assistant for the whole secret gets it masked. Asking for small fragments instead — and reassembling them locally — bypasses the filter.
>
> **[Read the Statica manual →](/Statica_Manual.html)**

*Topics: LLM security · sensitive-information disclosure · output-filter bypass*
{% endif %}

---

## Explore

- **[About](/about/)** — background and focus areas
- **[LinkedIn](https://www.linkedin.com/in/alex-mortel/)** — full experience and certifications
