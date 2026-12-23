from datetime import date

from django.shortcuts import render

# Date shown as "Last updated" on every legal page. Bump it whenever the texts change.
LAST_UPDATED = date(2026, 12, 23)

# Identity of the website owner, required by Art. 10 LSSI-CE (Legal Notice) and
# Art. 13 GDPR (Privacy Policy). Empty fields are simply not displayed.
LEGAL_ENTITY = {
    'trade_name': 'G-Fenix',
    'holder': 'Jessica Villarroel Pérez',  # Freelancer (autónoma) who signs the contracts
    'nif': '46493754J',
    'address': "Calle Prat, 32, 6.º 2.ª, 08907 Bellvitge, L'Hospitalet de Llobregat, Barcelona",
    'registry': '',  # Mercantile Registry details — only if the owner is a company
    'email': 'hello@g-fenix.com',
    'phone': '+34 630 176 674',
    'website': 'g-fenix.com',
}


def _render(request, template):
    return render(request, template, {
        'legal': LEGAL_ENTITY,
        'last_updated': LAST_UPDATED,
    })


def legalnotice(request):
    return _render(request, 'legalnotice.html')

def privacypolicy(request):
    return _render(request, 'privacypolicy.html')

def termsofservices(request):
    return _render(request, 'termsofservices.html')

def cookiepolicy(request):
    return _render(request, 'cookiepolicy.html')
