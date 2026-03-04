
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Trash2, Edit3, Save, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface CustomTemplate {
  id: string;
  title: string;
  text: string;
  category: string;
}

interface CustomTemplatesProps {
  onSelectTemplate: (template: string) => void;
}

const CustomTemplates = ({ onSelectTemplate }: CustomTemplatesProps) => {
  const [customTemplates, setCustomTemplates] = useState<CustomTemplate[]>([]);
  const [isCreating, setIsCreating] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newTemplate, setNewTemplate] = useState({
    title: "",
    text: "",
    category: ""
  });
  const { toast } = useToast();

  const handleSaveTemplate = () => {
    if (!newTemplate.title.trim() || !newTemplate.text.trim()) {
      toast({
        title: "Missing Information",
        description: "Please enter both title and message",
        variant: "destructive",
      });
      return;
    }

    const template: CustomTemplate = {
      id: Date.now().toString(),
      title: newTemplate.title,
      text: newTemplate.text,
      category: newTemplate.category || "Custom"
    };

    setCustomTemplates([...customTemplates, template]);
    setNewTemplate({ title: "", text: "", category: "" });
    setIsCreating(false);

    toast({
      title: "✨ Template Saved!",
      description: "Your custom template has been added",
    });
  };

  const handleDeleteTemplate = (id: string) => {
    setCustomTemplates(customTemplates.filter(template => template.id !== id));
    toast({
      title: "Template Deleted",
      description: "Your custom template has been removed",
    });
  };

  const handleEditTemplate = (template: CustomTemplate) => {
    setNewTemplate({
      title: template.title,
      text: template.text,
      category: template.category
    });
    setEditingId(template.id);
    setIsCreating(true);
  };

  const handleUpdateTemplate = () => {
    if (!newTemplate.title.trim() || !newTemplate.text.trim()) {
      toast({
        title: "Missing Information",
        description: "Please enter both title and message",
        variant: "destructive",
      });
      return;
    }

    setCustomTemplates(customTemplates.map(template =>
      template.id === editingId
        ? { ...template, title: newTemplate.title, text: newTemplate.text, category: newTemplate.category }
        : template
    ));

    setNewTemplate({ title: "", text: "", category: "" });
    setIsCreating(false);
    setEditingId(null);

    toast({
      title: "✨ Template Updated!",
      description: "Your custom template has been updated",
    });
  };

  const cancelEdit = () => {
    setNewTemplate({ title: "", text: "", category: "" });
    setIsCreating(false);
    setEditingId(null);
  };

  return (
    <Card className="shadow-lg border-blue-200">
      <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50">
        <CardTitle className="flex items-center justify-between">
          <span className="flex items-center gap-2">
            <Edit3 className="text-blue-500" size={24} />
            Your Custom Templates
          </span>
          <Button
            onClick={() => setIsCreating(true)}
            size="sm"
            className="bg-blue-500 hover:bg-blue-600"
          >
            <Plus size={16} className="mr-1" />
            Add New
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4">
        {isCreating && (
          <div className="mb-6 p-4 border border-blue-200 rounded-lg bg-blue-50">
            <h4 className="font-medium text-gray-700 mb-3">
              {editingId ? "Edit Template" : "Create New Template"}
            </h4>
            <div className="space-y-3">
              <div>
                <Label htmlFor="template-title">Template Title</Label>
                <Input
                  id="template-title"
                  placeholder="e.g., Good Morning Message"
                  value={newTemplate.title}
                  onChange={(e) => setNewTemplate({...newTemplate, title: e.target.value})}
                  className="border-blue-200"
                />
              </div>
              <div>
                <Label htmlFor="template-category">Category (Optional)</Label>
                <Input
                  id="template-category"
                  placeholder="e.g., Morning, Evening, Special"
                  value={newTemplate.category}
                  onChange={(e) => setNewTemplate({...newTemplate, category: e.target.value})}
                  className="border-blue-200"
                />
              </div>
              <div>
                <Label htmlFor="template-text">Message Text</Label>
                <Textarea
                  id="template-text"
                  placeholder="Write your romantic message here..."
                  value={newTemplate.text}
                  onChange={(e) => setNewTemplate({...newTemplate, text: e.target.value})}
                  rows={4}
                  className="border-blue-200 resize-none"
                />
              </div>
              <div className="flex gap-2">
                <Button
                  onClick={editingId ? handleUpdateTemplate : handleSaveTemplate}
                  size="sm"
                  className="bg-green-500 hover:bg-green-600"
                >
                  <Save size={16} className="mr-1" />
                  {editingId ? "Update" : "Save"}
                </Button>
                <Button
                  onClick={cancelEdit}
                  variant="outline"
                  size="sm"
                >
                  <X size={16} className="mr-1" />
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        )}

        {customTemplates.length === 0 && !isCreating && (
          <div className="text-center py-8 text-gray-500">
            <Edit3 size={48} className="mx-auto mb-3 text-gray-300" />
            <p>No custom templates yet</p>
            <p className="text-sm">Click "Add New" to create your first template</p>
          </div>
        )}

        {customTemplates.length > 0 && (
          <div className="space-y-4">
            {customTemplates.map((template) => (
              <div key={template.id} className="border border-gray-200 rounded-lg p-3">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="font-medium text-gray-800">{template.title}</h4>
                    {template.category && (
                      <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                        {template.category}
                      </span>
                    )}
                  </div>
                  <div className="flex gap-1">
                    <Button
                      onClick={() => handleEditTemplate(template)}
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0"
                    >
                      <Edit3 size={14} />
                    </Button>
                    <Button
                      onClick={() => handleDeleteTemplate(template.id)}
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0 text-red-500 hover:text-red-700"
                    >
                      <Trash2 size={14} />
                    </Button>
                  </div>
                </div>
                <Button
                  variant="outline"
                  className="w-full text-left p-3 h-auto border-gray-200 hover:border-blue-300 hover:bg-blue-50 justify-start"
                  onClick={() => onSelectTemplate(template.text)}
                >
                  <span className="text-sm leading-relaxed text-gray-700">
                    {template.text}
                  </span>
                </Button>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default CustomTemplates;