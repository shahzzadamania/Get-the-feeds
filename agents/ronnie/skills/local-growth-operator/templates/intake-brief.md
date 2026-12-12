# Intake Brief

Fill this before touching the profile. Anything unknown is asked, not assumed. Save the filled version as `client.json`; `scripts/gbp_score.py` reads exactly this schema.

## Questions for the Owner

**Business**
1. Legal name and the name on the signage? (They are often different; the profile uses the signage.)
2. What do you want to be called when a customer describes you to a friend?
3. Year opened, and anything a customer would find reassuring (licences, certifications, brands carried)?
4. One location or several? Address for each, or the areas you travel to?

**Money**
5. List every service you sell, with the price or the "from" price, in the order they earn you most.
6. Which service do you want more of in the next 90 days?
7. What do you refuse to do, or what are you not licensed to do?

**Operations**
8. Opening hours, day by day. Which day is the weekend here? Any prayer-time or lunch closure?
9. The next five holiday or seasonal changes in the next 90 days.
10. Do you take walk-ins, bookings, or both? Which link should the profile point to?
11. Who answers the phone, and what number should customers call?

**Customers**
12. Describe your three best customers — age, area, why they came.
13. What do they ask on the phone before booking?
14. Name five competitors, and say what they do better.
15. Which three neighbourhoods do most customers come from?

**Reputation**
16. Which platforms matter to you — Google only, or also TripAdvisor, Zomato, Practo, Justdial, Booking.com?
17. Who currently replies to reviews, and how long does it take?
18. Has anyone ever offered something in exchange for a review? (If yes, stop that immediately — it is a policy violation.)
19. Any review, complaint, or incident we should expect to see?

**Brand and access**
20. Three words for how you want to sound, and three you never want to sound like.
21. Languages your customers use, and which of them you can answer reviews in.
22. Who approves publishing: you, a manager, or Ronnie directly?
23. Who has owner or manager access to the Google profile today?
24. Is there a website, and who controls it? Is Search Console verified?
25. What does success look like in 90 days — calls, bookings, walk-ins, ranking?

## client.json

```json
{
  "business": {
    "name": "Marina Dental Studio",
    "primary_category": "Dentist",
    "secondary_categories": ["Dental Clinic", "Cosmetic Dentist"],
    "address": "Shop 4, Marina Walk, Dubai Marina, Dubai",
    "service_area": ["Dubai Marina", "JLT", "Al Barsha"],
    "phone": "+971 4 555 1234",
    "website": "https://marinadental.example",
    "booking_link": "https://marinadental.example/book",
    "languages": ["en", "ar"]
  },
  "profile": {
    "name_compliant": true,
    "description": "",
    "description_chars": 0,
    "hours_complete": true,
    "special_hours_days": 0,
    "services_count": 0,
    "services_with_price": 0,
    "attributes_true": 0,
    "photos_total": 0,
    "photos_last_30d": 0,
    "posts_last_30d": 0,
    "qna_seeded": false,
    "website_link_has_utm": false
  },
  "reviews": {
    "total": 0,
    "rating": 0,
    "last_review_days": 999,
    "response_rate": 0,
    "median_response_hours": 999
  },
  "risk": {
    "incentivized_reviews": false,
    "review_gating": false,
    "ai_premises_photos": false,
    "name_keyword_stuffed": false,
    "health_claims": false
  },
  "market": "AE",
  "vertical": "clinics_dentists",
  "autonomy": "publish_positive_draft_negative",
  "refund_threshold_aed": 500
}
```

## What the Brief Decides

- `primary_category` and `secondary_categories` drive the profile rewrite.
- `languages` drives the review request pack and post duplication.
- `autonomy` drives the publish/draft split; the default is publish positives, draft negatives and sensitive.
- `vertical` selects the playbook in `references/industries.md`.
- `market` selects hours, holidays, citation set and compliance notes from `references/market-uae-india.md`.
