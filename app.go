package main

import (
	"context"
	"fmt"
)

// App struct
type App struct {
	ctx context.Context
}

// ContentItem defines the structure of your content
type ContentItem struct {
	ID      string   `json:"id"`
	Title   string   `json:"title"`
	Content string   `json:"content"`
	Links   []string `json:"links"`
}

// NewApp creates a new App application struct
func NewApp() *App {
	return &App{}
}

// startup is called when the app starts. The context is saved
func (a *App) startup(ctx context.Context) {
	a.ctx = ctx
}

// Greet returns a greeting for the given name
func (a *App) Greet(name string) string {
	return fmt.Sprintf("Hello %s, It's show time!", name)
}

// GetContent returns a static list of content items
func (a *App) GetContent() []ContentItem {
	return []ContentItem{
		{
			ID:      "1",
			Title:   "First Item",
			Content: "This is the first content item.",
			Links:   []string{"https://example.com", "https://wails.io"},
		},
		{
			ID:      "2",
			Title:   "Second Item",
			Content: "This is the second content item.",
			Links:   []string{"https://example.org"},
		},
	}
}
