---
title: Writing
date_format: "2006"        # Go date layout: 2006 = year, 2 Jan 2006, 01-02-06 = mm-dd-yy
columns: [1.6, 1.4, 0.8]   # relative widths: title/citation, summary, tags
publisher_in_body: false    # false: publisher follows the title; true: it opens the middle column
build:
  render: never             # no standalone section page; the home page lists everything
cascade:
  build:
    render: never           # no standalone page per entry either
---
