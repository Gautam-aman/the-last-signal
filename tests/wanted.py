press('z');visible('#reticle');p.keyboard.down('Enter');p.wait_for_selector('#badges .lit:nth-child(3)');p.keyboard.up('Enter')
snap('response');assert p.locator('#badges .lit').count()>=3
press('m');visible('#map');assert p.locator('#go').is_disabled()
press('Enter');visible('#map');press('m');hidden('#map')
