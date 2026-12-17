# LotsStore tools

Read the live list and schemas from the connected server (also published without sign-in at https://api.lotsstore.app/tools.json). This page groups them by job.

## Stores and storefront
- `list_stores`, `get_store`: the stores you can access, with address, status, country, currency and your role.
- `create_store`: a new store (needs a plan slot or credits; country sets the currency).
- `update_store`: name, description, settings.
- `archive_store` (owner, `confirm_name` = the store name; storefront offline, billing stops, nothing deleted) and `restore_store` (within 30 days; needs room on a plan or credits).
- `publish_store`: put the storefront live. Its `warnings` (and `checkout_enabled`, `delivery_enabled`, `pickup_enabled`) say what is not set up yet and which tool sets it.
- `update_storefront_settings`: theme template (minimal, editorial, catalog, boutique, marketplace), content, navigation, policies and SEO; `operation` is `save_draft`, `publish` or `reset_draft`. An unknown theme value is refused with the allowed list; links use the store pages (`/shop`, `/categories/<handle>`, `/collections/<handle>`, `/products/<handle>`, `/pages/about`, `/contact`, `/search`, `/cart`, `/policies/...`).
- `list_store_activity`: recent changes in the store.

## Products and catalog
- `list_products`, `get_product`, `add_product`, `bulk_add_products` (up to 100), `update_product`, `delete_product`. Add and bulk add take options, variants with prices and stock, `category_ids`, `collection_id` and `tags` in the same call; `tags` on update replaces the list.
- `create_product_image_upload`, `complete_product_image_upload`: upload a photo file (JPEG, PNG, WebP or GIF; 10 MB for a product, 5 MB for the hero). Create returns a short-lived `upload_url`; PUT the bytes with its `Content-Type` header, then complete with `file_key`. Complete checks the file, then adds it to the product (`product_id`), saves it as the storefront hero in the draft (`kind: hero`, owners and admins), or returns its `url` for `add_product` `images`.
- `create_digital_file_upload`, `complete_digital_file_upload`, `remove_digital_file`: the files of a digital product (`digital: true` on add or update). Create returns a short-lived `upload_url`; PUT the bytes with its `Content-Type` header, then complete with `file_key`. Up to 500 MB per file and 10 per product; private. A removed file stays downloadable for buyers who already paid.
- `add_product_variant`, `update_product_variant`, `delete_product_variant`: variants with options, prices (minor units), SKU, barcode, weight and dimensions.
- `list_categories`, `create_category`, `update_category`, `delete_category`: nested categories with display order (`rank`, lower first; a new category goes last, a new store's are 0, 1, 2).
- `list_collections`, `create_collection`, `update_collection`, `delete_collection`.

## Inventory
- `list_inventory`: stock per variant (in stock, reserved, incoming, available).
- `update_inventory`: set a variant's stock.

## Orders
- `list_checkout_orders`, `get_checkout_order`: order requests with payment and acceptance states.
- `update_checkout_order`: `verify_payment`, `payment_not_found`, `record_offline_payment`, `accept`, `reject` (with `reason`).
- `operate_checkout_order`: `start_processing`, `fulfill`, `ship`, `deliver`, `cancel`, `manual_refund`.
- `resend_order_downloads`, `reset_order_downloads`: a digital order's download links emailed again, or each file's 5 downloads given back (owner, admin or manager; not for a refunded or canceled order).
- `list_orders`, `get_order`: confirmed orders with items, totals, customer, addresses, payment and fulfilment.

## Customers and reviews
- `list_customers`, `get_customer`.
- `list_product_reviews`, `moderate_product_review`, `reply_product_review`.

## Discounts
- `list_promotions`, `create_promotion` (code, `percentage` or `fixed`, value, optional usage limit), `update_promotion`, `delete_promotion`.

## Payments
- `get_payment_settings`, `update_payment_settings`: checkout on or off, test or live, methods (Stripe, Razorpay, UPI, WhatsApp) and automatic acceptance of verified payments.
- `start_payment_oauth`, `start_razorpay_onboarding`, `connect_razorpay`: connect the merchant's own Razorpay account (India-registered businesses).
- `connect_stripe`: returns the store's Payments page, where the owner pastes one Stripe restricted key, and the steps page. Never takes a key.

## Shipping and taxes
- `get_shipping_settings`, `update_shipping_settings`: origin, zones, pickup and manual delivery rates. A new store starts with Standard delivery off without a price and local pickup off: set a price (or free delivery) and turn it on, and turn pickup on with `pickup_instructions`.
- `get_tax_settings`, `update_tax_settings`.

## Domains
- `list_custom_domains`, `add_custom_domain` (returns one CNAME to customers.mylots.store), `verify_custom_domain`, `delete_custom_domain`.

## Team
- `list_store_members`, `add_store_member` (sends an invitation; access starts when they accept, 14 days), `update_store_member`, `remove_store_member` (also cancels a pending invitation). Roles: admin, manager, staff, viewer.
- `accept_store_invitation` (token from the invitation link, signed in with the invited email), `leave_store` (anyone but the owner).

## Analytics and billing
- `get_store_analytics`: revenue, orders, average order value, funnel, daily history, compared with the previous period.
- `get_billing`, `create_checkout`: plan, coverage, credits; checkout links for plans and credits.
