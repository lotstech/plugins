# LotsBusiness Common Workflows

## 1. Start a business (no website yet)

```
1. search_businesses(q=name) or find_businesses_in_city(city, category)   -> already listed? then claim_business
2. create_business(name, business_type, category_slugs, city_slug or city and state, country_code, phone)
   with only the values the owner confirms; categories from list_business_categories ("other" when nothing fits)
   -> a private draft, not live. NOT_LIVE_LIMIT: an account has at most 2 businesses that are not live
   list_in_directory: true only if the owner wants the free directory listing (off by default)
3. get_business_completeness(business_id)           -> ask the owner only for what is missing
4. set_business_hours (all seven days) / set_business_services / set_business_links / add_business_media
```

## 2. Build the draft website, then go live

```
1. get_build_status(business_id)                     -> the interview questions and the price (allowance.credits)
2. build_site_with_ai(business_id, answers)          -> CREDITS_CONFIRMATION_REQUIRED with price and balance
   tell the owner; with their yes: build_site_with_ai(..., confirm_credits: true)
   (in a team workspace only the workspace owner or an admin can approve: allowance.credits.you_can_pay)
3. get_build_status(business_id) until ready         -> the private preview link (1 hour; the draft stays)
4. Show the owner the preview; changes: build_site_with_ai(business_id, instruction)
5. go_live(business_id)                              -> how (plan, credits or pay), free_month, message
   a manager or viewer gets may_go_live: false: ask the owner or an admin
6. go_live(business_id, confirm: true)               -> only after the owner agrees to the price
   how was "pay": create_checkout(plan, cycle, business_id) or create_checkout(amount_usd, business_id); see workflow 3
7. publish_site_content(site_id)                     -> only after the owner approves; live on yourname.lotssite.com
```

## 3. After a checkout

```
1. create_checkout(..., business_id)                 -> give the owner the link; never pay for them
2. When they say they paid: go_live(after_payment: true, business_id, paid_with: "plan" or "credits")
   "plan" after a plan checkout, "credits" after a credits top-up (only credits puts it live on credits)
3. activated lists what went live; to_choose: the plan has fewer places than businesses waiting,
   so the owner picks and you call go_live(business_id, confirm: true)
   nothing yet: the payment can take a minute; call once more, or check get_billing
```

## 4. Already have a website: the free report

```
1. run_website_report(url, service, town)            -> up to 3 minutes; public addresses only
   status running: get_website_report(report_id) a minute later; failed: pass on message (not counted)
   REPORT_LIMIT: 2 per account every 30 days (details.limits.next_free_at); REPORT_BUDGET: try after retry_after
2. Pass on each check's issues and fixes; offer only what next lists. Never promise a ranking
3. list_website_reports                              -> one per website, with limits (used, left, next_free_at)
```

## 5. Move my website to LotsBusiness

```
1. run_website_report(url, service, town)            -> workflow 4
2. create_business(...) with the details the report found (confirm them with the owner)
3. build_site_with_ai(business_id, report_id)        -> or from_website; reads the home page and up to 5 main pages
   and rebuilds it with their own words, fixing what the report found (price and confirm_credits as in workflow 2)
4. get_build_status(business_id)                     -> from_site and before_after; show the owner the preview
5. go_live (price, then confirm: true), publish_site_content
6. connect_site_domain(site_id, hostname) with the domain they already own; the old site works until they switch
7. Link their Google profile (workflow 9), then workflow 10. Never offer to buy or transfer a domain
   To keep a static site exactly as it is instead: import_static_site once the business is live
```

## 6. Website from a kit (live business)

```
1. suggest_site_kit(business_id)
2. create_site(business_id, from_kit, theme)         -> first version with a preview_url
3. Send the owner the preview_url; apply changes with edit_site_texts or update_site_theme
4. publish_site(site_id)                             -> only after the owner approves
```

## 7. Custom website written by you (live business)

```
1. get_site_guide                                    -> markers, editable regions, quality bar
2. create_site(business_id)
3. upload_site_image(site_id, path="images/shop.jpg", image_url)   -> its blob (sha256)
4. create_site_version(site_id, files=[{path:"index.html",content:"…"},{path:"images/shop.jpg",blob:"<sha256>"}], message)
   -> check result and preview_url (later edits: base_version + only the changed files)
5. Fix every check error, save again, share the preview, publish after approval
```

## 8. Own domain and business email

```
1. connect_site_domain(site_id, hostname="www.example.com")   -> the DNS record to add
2. The owner adds it at their registrar
3. get_site_domain_status(site_id)                             -> wait for active
4. setup_business_email(business_id)                           -> the ownership TXT record to add
5. verify_business_email(business_id) after the owner adds it
6. The owner finishes in LotsMail (manage_url): it shows the mail records (MX, SPF, DKIM, DMARC), checks them, and creates mailboxes
```

## 9. Google Business Profile

```
1. start_google_business_oauth(business_id)          -> the owner connects Google in their browser
2. get_google_business_connection_status             -> an existing profile? link_google_business_location instead
   0 profiles found? Maybe the wrong Google account: disconnect_google_business(confirm: true, after the owner agrees), then step 1 again (Google's account chooser)
3. search_google_business_categories(query)          -> the Google category name
4. prepare_google_business_profile(business_id, google_account_name, google_category_name)   -> show the owner the exact payload
5. create_google_business_profile(preview_id, confirmation_token)   -> only after the owner approves
6. get_google_business_verification_options          -> offer what Google offers; never promise the result
7. create_google_business_post(business_id, summary, image_url or call_to_action)   -> after the owner approves the text
```

## 10. Same details everywhere

```
1. check_same_details(business_id)                   -> google, website and directories next to the business's details
   pass on summary; compared is how many places were really checked
2. Google differs: prepare_google_business_update(business_id, from_business: true)   -> show the owner the changes
   then apply_google_business_update(preview_id, confirmation_token) after their yes
3. A directory differs: the owner updates it there, then record_directory_submission(..., status) again
```

## 11. Local directories

```
1. list_business_directories(business_id)            -> audited directories for its country and trade
2. get_listing_pack(business_id)                     -> the same facts for every directory; fix anything in `missing` first
3. The owner or agency submits on each directory's site
4. record_directory_submission(business_id, directory_id, status, listing_url)
```

## 12. Agency: build for a client, then hand it over

```
1. create_workspace(name="Acme Agency")
2. invite_workspace_member(workspace_id, email, role="manager")   for the team
3. create_business(..., workspace_id) and build its site as in workflow 2 (or 6 and 7 once it is live)
4. create_approval_link(business_id, scope="all")                 -> the client approves without an account
5. preview_business_handover(business_id)                         -> show the person what moves and what stays, and why
6. start_business_handover(business_id, to_email)                  -> the client accepts into their own workspace; the business and its linked apps move in one step and they pay from then on
7. finish_business_handover(business_id)                           -> later, moves what waited (see moves in list_business_handovers)
```
