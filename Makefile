
LIB_NAME := ravcredit-lib
DIST_DIR := dist/$(LIB_NAME)

.PHONY: build publish all clean

build:
	ng build $(LIB_NAME)

publish: build
	cd $(DIST_DIR) && npm publish

all: build publish

clean:
	# Removes all dist outputs (safe if you only publish from dist/)
	rm -rf dist
